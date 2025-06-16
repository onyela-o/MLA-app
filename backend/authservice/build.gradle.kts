import org.gradle.api.tasks.testing.Test
import java.io.ByteArrayOutputStream
import java.io.File
import org.gradle.api.tasks.Exec

plugins {
    java
    id("org.springframework.boot") version "3.2.0"
    id("io.spring.dependency-management") version "1.1.4"
    id("jacoco")
}

group = "com.example"
version = "0.0.1-SNAPSHOT"

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
}

repositories {
	mavenCentral()
	gradlePluginPortal()
}

dependencies {
	implementation("org.springframework.boot:spring-boot-starter-data-mongodb")
	implementation("org.springframework.boot:spring-boot-starter-security")
	implementation("org.springframework.boot:spring-boot-starter-web")
	implementation("org.springframework.boot:spring-boot-starter-validation")
	implementation("com.auth0:java-jwt:4.5.0")
    implementation("org.springframework.boot:spring-boot-starter-actuator")
    implementation("io.micrometer:micrometer-registry-prometheus")
   
    // the core OpenTelemetry SDK
    implementation 'io.opentelemetry:opentelemetry-api:1.38.0'
    implementation 'io.opentelemetry:opentelemetry-sdk:1.38.0'

    // exporter (OTLP is the default and works with most backends like Jaeger Grafana)
    implementation 'io.opentelemetry:opentelemetry-exporter-otlp:1.38.0'

    // semantic conventions (for span names, attributes)
    implementation 'io.opentelemetry:opentelemetry-semconv:1.38.0-alpha'

	testImplementation("org.springframework.boot:spring-boot-starter-test")
	testImplementation("org.springframework.security:spring-security-test")
	testImplementation("org.mockito:mockito-core:5.4.0")
	testImplementation("com.github.javafaker:javafaker:1.0.2") {
		exclude(group = "org.yaml", module = "snakeyaml")
	}

	compileOnly("org.projectlombok:lombok:1.18.38")
	annotationProcessor("org.projectlombok:lombok:1.18.38")

}

springBoot {
    mainClass.set("com.authservice.auth.AuthApplication")
}

springBoot {
    mainClass.set("com.authservice.auth.AuthApplication")
}

tasks.test {
    testLogging {
        events("passed", "failed", "skipped") 
    }
}

tasks.withType<Test> {
    useJUnitPlatform()
}

tasks.jacocoTestReport {
    dependsOn(tasks.test)
    reports {
        xml.required.set(true)
        html.required.set(true)
    }
}

// Generate the Jacoco report after tests and include it in the build
tasks.jacocoTestCoverageVerification {
    dependsOn(tasks.jacocoTestReport)
    violationRules {
        rule {
            limit {
                counter = "INSTRUCTION" // Make sure we are verifying instruction coverage
                minimum = 0.70.toBigDecimal() // 70% instruction coverage threshold
            }
        }
    }
}

// Custom task to parse the coverage report
tasks.register("checkTestCoverage") {
    group = "verification"
    description = "Checks instruction coverage percentage from the Jacoco XML report"

    doLast {
        val coverageXml = file("build/reports/jacoco/test/jacocoTestReport.xml")
        if (coverageXml.exists()) {
            // Create a ByteArrayOutputStream to capture output
            val outputStream = ByteArrayOutputStream()

            // Execute the external shell script to parse the Jacoco XML file and calculate coverage
            val result = exec {
                commandLine("bash", "scripts/parse-coverage.sh", coverageXml.absolutePath)
                standardOutput = outputStream // Capture the output into ByteArrayOutputStream
                errorOutput = System.err // Direct error messages to stderr
                isIgnoreExitValue = true // Ensure the task doesn't fail on non-zero exit code
            }

            // Convert the captured output to a string and trim it
            val coverageOutput = outputStream.toString().trim()

            // Print the calculated instruction coverage
            println("🔍 Instruction Coverage: $coverageOutput%")

            // Enforce minimum coverage threshold (e.g., 70%)
            val coverageThreshold = 70
            if (coverageOutput.toDouble() < coverageThreshold) {
                throw GradleException("⚠️ Coverage below threshold! Current coverage: $coverageOutput%. Minimum required: $coverageThreshold%.")
            }
        } else {
            throw GradleException("⚠️ Coverage report not found.")
        }
    }
}

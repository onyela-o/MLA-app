FROM gradle:8.5-jdk21 AS build

WORKDIR /home/gradle/src

COPY . . 

RUN gradle clean bootJar --no-daemon --refresh-dependencies

FROM eclipse-temurin:21-jre

ADD https://github.com/open-telemetry/opentelemetry-java-instrumentation/releases/latest/download/opentelemetry-javaagent.jar /otel/opentelemetry-javaagent.jar


EXPOSE 8080

COPY --from=build /home/gradle/src/build/libs/*.jar /app/authservice.jar

CMD ["java", "-javaagent:/otel/opentelemetry-javaagent.jar", "-jar", "/app/authservice.jar"]

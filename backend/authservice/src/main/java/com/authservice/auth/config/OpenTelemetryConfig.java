package com.authservice.auth.config;

import io.opentelemetry.api.OpenTelemetry;
import io.opentelemetry.api.trace.Tracer;
import io.opentelemetry.sdk.OpenTelemetrySdk;
import io.opentelemetry.sdk.trace.SdkTracerProvider;
import io.opentelemetry.sdk.trace.export.BatchSpanProcessor;
import io.opentelemetry.exporter.otlp.trace.OtlpGrpcSpanExporter;
import io.opentelemetry.sdk.trace.export.SimpleSpanProcessor;

import io.opentelemetry.sdk.resources.Resource;
import io.opentelemetry.api.common.Attributes;
import io.opentelemetry.api.common.AttributeKey;


import jakarta.annotation.PostConstruct;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// This file is required if using the manual approach - which gives us a lot more flexibility and allows for much more
// interesting tracing than simply using auto-instrumentation

@Configuration
public class OpenTelemetryConfig {

       @Bean
        public OpenTelemetry openTelemetry() {

            
        Resource serviceNameResource = Resource.create(
            Attributes.of(AttributeKey.stringKey("service.name"), "authservice")
        );
            
        OtlpGrpcSpanExporter exporter = OtlpGrpcSpanExporter.builder()
            .setEndpoint("http://otel-collector:4317")
            .build();

        SdkTracerProvider tracerProvider = SdkTracerProvider.builder()
            .setResource(Resource.getDefault().merge(serviceNameResource))
            .addSpanProcessor(SimpleSpanProcessor.create(exporter))
            .build();

        OpenTelemetrySdk openTelemetrySdk = OpenTelemetrySdk.builder()
            .setTracerProvider(tracerProvider) 
            .build();

        return openTelemetrySdk;
        }

        @Bean
        public Tracer tracer(OpenTelemetry openTelemetry) {
            return openTelemetry.getTracer("authservice", "1.0.0");
        }
}

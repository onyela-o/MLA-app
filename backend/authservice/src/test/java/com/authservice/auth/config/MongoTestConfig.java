package com.authservice.config;

import org.springframework.context.ApplicationContextInitializer;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.test.context.support.TestPropertySourceUtils;
import org.testcontainers.containers.MongoDBContainer;

public class MongoTestConfig implements ApplicationContextInitializer<ConfigurableApplicationContext> {

    private static final MongoDBContainer mongo = new MongoDBContainer("mongo:4.4.3");

    static {
        mongo.start();
    }

    @Override
    public void initialize(ConfigurableApplicationContext context) {
        TestPropertySourceUtils.addInlinedPropertiesToEnvironment(
            context,
            "spring.data.mongodb.uri=" + mongo.getReplicaSetUrl()
        );
    }
}
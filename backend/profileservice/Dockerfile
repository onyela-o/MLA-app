FROM gradle:8.5-jdk21 AS build

WORKDIR /home/gradle/src

COPY . . 

RUN gradle clean bootJar --no-daemon --refresh-dependencies

FROM eclipse-temurin:21-jre

WORKDIR /app

EXPOSE 8080

# Copy the generated jar into app folder
COPY --from=build /home/gradle/src/build/libs/*.jar /app/profileservice.jar

# Run the jar
CMD ["java", "-jar", "/app/profileservice.jar"]
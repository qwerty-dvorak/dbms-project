# Multi-stage Dockerfile for the Inventra backend
FROM gradle:8.6-jdk21 as builder
WORKDIR /workspace
COPY --chown=gradle:gradle . /workspace
RUN gradle --no-daemon clean bootJar --no-parallel

FROM eclipse-temurin:21-jre
WORKDIR /app
# Copy the assembled Spring Boot jar (match any jar produced)
COPY --from=builder /workspace/build/libs/*.jar /app/app.jar
EXPOSE 8080
ENV JAVA_OPTS="-Xms256m -Xmx512m"
ENTRYPOINT ["sh","-c","exec java $JAVA_OPTS -jar /app/app.jar"]

This branch is for learning/experimentation purposes (ES) :)

# Ports

* To access prometheus: localhost:9090 - can enter queries
* To access grafana: localhost:4000 - can add data sources and create dashboards. Reduce or expand time periods, run queries


# Grafana

Go to add data source
select prometheus
connection: prometheus server url: http://localhost:9090
save and test

Add dashboard
add visualisation

# analytics

test analytics


# nginx

We are using nginx as a reverse proxy - but we are also using docker compose with a shared app-network, so I don't believe that weneed to explicitly proxy the /metrics or /actuator prometheus endpoints through nginx.
Best practice to have Prometheus scrape services internally not through nginx


Queries

rate(process_cpu_seconds_total[5m]) - works

sum(rate(http_requests_total[5m])) by (method, status_code) - works - had to remove flask as our analytics service is now built with fastapi

jvm_memory_used_bytes{area="heap"} - nothing at present since auth prometheus endpoint is down
frontend prometheus endpoint is also down



NB
Can only add monitoring for analytics, auth and activity-tracking at present, since mlservice and activityfinder are WIP, and profile - parts of the backend e.g. Dockerfile need to be merged in.




# To do

* Add custom queries
* Set up alerts
* Integrate Opentelemetry for distributed tracing
* Open a proper branch linked to Jira




# Jaeger

To view jaeger - go to
localhost:16686


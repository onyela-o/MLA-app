This branch is for learning/experimentation purposes (ES) :)

# Ports

* To access prometheus: localhost:9090
* To access grafana: localhost:4000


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





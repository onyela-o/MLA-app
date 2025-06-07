import logging

def setup_logging():
    """
    Configures the global logging system for the application.

    - Sets the log level to INFO (includes INFO, WARNING, ERROR, CRITICAL).

    Example output:
    2025-06-07 13:42:15 [INFO] app.service: Activity created: <Activity(...)>
    """
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
    )
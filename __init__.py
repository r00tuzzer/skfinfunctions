import logging
import azure.functions as func


def main(req: func.HttpRequest) -> func.HttpResponse:
    logging.info("HelloWorld function triggered.")

    name = req.params.get("name")
    if not name:
        try:
            req_body = req.get_json()
        except ValueError:
            req_body = {}
        name = req_body.get("name", "World")

    return func.HttpResponse(
        f"Hello, {name}!",
        status_code=200
    )

request (Middleware) --> response

Client --> Request --> Middleware (Logging) ---> Middleware (Authentication) --> Route Handler --> Response -->

## Express Request Lifecycle

- The Express request lifecycle is the sequence of steps that an HTTP request goes through from the moment it is received by the server until a response is sent back to the client. It involves several components, including middleware functions and route handlers.

### Request Pipeline flow

- Req - contains information about the incoming HTTP request, such as headers, query parameters, and body data.
- Res - contains methods and properties for sending a response back to the client, such as res.send(), res.json(), and res.status(), res.get()

## Lifecycle Stages

1. Global Middleware: These are middleware functions that are executed for every incoming request, regardless of the route. They can be used for tasks like logging, authentication, and parsing request bodies.
2. Route-specific Middleware: These middleware functions are executed only for specific routes. They can be used to perform tasks that are relevant to a particular route, such as validating request parameters or checking user permissions.
3. Controller and Exit:
   - Controller: The controller is responsible for handling the business logic of the application. It processes the request, interacts with the database or other services, and prepares the response.
   - Exit: After the controller has processed the request, it sends a response back to the client. This can be done using methods like res.send(), res.json(), or res.redirect(). Once the response is sent, the request lifecycle is complete.

{
success: true,
message: "Request lifecycle completed successfully."
}
<h1> Successful Request Lifecycle </h1>
<p> Request lifecycle completed successfully </p>

- Client -> Controller -> Model -> Database -> Model -> Controller -> Response -> Client
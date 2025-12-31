# Pre-Assignment Questions & Answers

### What do you think are the greatest areas of risk in completing the project?

One of the greatest areas of risk in my opinion is implementing the coordination of real-time state across multiple clients, i.e. with the Websocket. There are some complexities introduced, including connection lifecycle management, race conditions, and making sure it still works with different environments that the project can be deployed in. For example, I don't think a websocket solution would work with Vercel as it is a stateless architecture, meant to handle short lived request/response cycles and time out after a certain period, so it would be very uncertain that a websocket solution would work for the long term. Implementing a real app would require a more in depth message queue system, as well as proper user authentication where each user would have their own mood store.

Another risk is simply time management, there are a lot of parts to this project and managing time by breaking the work into clear milestones and validating each layer individually will be key for success.

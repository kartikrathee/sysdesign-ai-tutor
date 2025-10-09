
// High-level and low-level system design topics for the AI tutor

// High-level system design topics
export const highLevelTopics = [
  {
    id: "scalability",
    title: "Scalability",
    description: "Designing systems that can handle growth in users, traffic, or data volume.",
    keyPoints: [
      "Horizontal vs. Vertical Scaling",
      "Database Sharding",
      "Load Balancing",
      "Caching Strategies",
      "Microservices Architecture"
    ],
    examples: ["Netflix", "Twitter", "Amazon"],
    commonQuestions: [
      "How would you scale a system to handle 1M concurrent users?",
      "What are the tradeoffs between horizontal and vertical scaling?",
      "When should you implement caching in your architecture?"
    ]
  },
  {
    id: "availability",
    title: "Availability & Reliability",
    description: "Creating fault-tolerant systems with high uptime and reliability.",
    keyPoints: [
      "Redundancy",
      "Failover Mechanisms",
      "Disaster Recovery",
      "SLAs, SLOs, and SLIs",
      "Circuit Breakers"
    ],
    examples: ["AWS", "Google Cloud", "Banking Systems"],
    commonQuestions: [
      "How would you design a system with 99.999% availability?",
      "What redundancy strategies would you implement for a critical financial system?",
      "How do you handle cascading failures in a microservices architecture?"
    ]
  },
  {
    id: "consistency",
    title: "Consistency & CAP Theorem",
    description: "Understanding data consistency models and the CAP theorem tradeoffs.",
    keyPoints: [
      "Strong vs. Eventual Consistency",
      "CAP Theorem Explained",
      "ACID vs. BASE",
      "Consensus Algorithms",
      "Distributed Transactions"
    ],
    examples: ["DynamoDB", "Cassandra", "MongoDB"],
    commonQuestions: [
      "Explain the CAP theorem and its implications for distributed systems.",
      "When would you choose eventual consistency over strong consistency?",
      "How would you handle consistency in a globally distributed database?"
    ]
  },
  {
    id: "dataStorage",
    title: "Data Storage & Management",
    description: "Choosing and designing appropriate data storage solutions.",
    keyPoints: [
      "SQL vs. NoSQL Databases",
      "Data Warehousing",
      "Data Lakes",
      "Time-Series Databases",
      "Storage Tradeoffs"
    ],
    examples: ["PostgreSQL", "MongoDB", "Amazon S3", "Snowflake"],
    commonQuestions: [
      "How would you choose between SQL and NoSQL for a specific application?",
      "Design a data storage solution for a social media platform.",
      "What storage solution would you use for IoT sensor data and why?"
    ]
  },
  {
    id: "systemDesignProcess",
    title: "System Design Process",
    description: "A step-by-step approach to tackling system design interviews.",
    keyPoints: [
      "Requirements Clarification",
      "API Design",
      "Data Model Design",
      "High-Level Component Design",
      "Detailed Design and Scaling"
    ],
    examples: ["URL Shortener", "News Feed", "Chat Application"],
    commonQuestions: [
      "Design a URL shortening service like TinyURL.",
      "How would you design Twitter's news feed?",
      "Design a distributed file storage service like Dropbox."
    ]
  }
];

// Low-level system design topics
export const lowLevelTopics = [
  {
    id: "apiDesign",
    title: "API Design",
    description: "Principles and practices for designing robust and scalable APIs.",
    keyPoints: [
      "RESTful API Design",
      "GraphQL",
      "gRPC",
      "API Versioning",
      "Rate Limiting and Throttling"
    ],
    examples: ["Stripe API", "GitHub API", "Twilio API"],
    commonQuestions: [
      "Design a RESTful API for a booking service.",
      "When would you choose GraphQL over REST?",
      "How would you implement API rate limiting?"
    ]
  },
  {
    id: "dataModeling",
    title: "Data Modeling & Database Schema Design",
    description: "Techniques for modeling data relationships and designing database schemas.",
    keyPoints: [
      "Entity-Relationship Diagrams",
      "Normalization vs. Denormalization",
      "Indexing Strategies",
      "Schema Evolution",
      "ORM Considerations"
    ],
    examples: ["E-commerce Database", "Content Management System", "Banking System"],
    commonQuestions: [
      "Design a database schema for an e-commerce platform.",
      "When should you denormalize your database schema?",
      "How would you model a social network's relationships?"
    ]
  },
  {
    id: "concurrency",
    title: "Concurrency & Parallelism",
    description: "Handling multiple operations and computational processes efficiently.",
    keyPoints: [
      "Threads vs. Processes",
      "Locks, Mutexes, and Semaphores",
      "Deadlocks and Race Conditions",
      "Asynchronous Programming",
      "Actor Model"
    ],
    examples: ["Web Servers", "Database Engines", "Game Engines"],
    commonQuestions: [
      "How would you implement a thread-safe counter?",
      "Explain how you would prevent deadlocks in a system.",
      "Design a concurrent task processing system."
    ]
  },
  {
    id: "caching",
    title: "Caching Strategies",
    description: "Implementing effective caching to improve performance and reduce load.",
    keyPoints: [
      "Cache Eviction Policies",
      "Write-Through vs. Write-Back Caching",
      "Cache Coherence",
      "Distributed Caching",
      "Cache Invalidation Strategies"
    ],
    examples: ["Redis", "Memcached", "CDNs"],
    commonQuestions: [
      "Design a caching system for a content delivery network.",
      "How would you implement cache invalidation in a distributed system?",
      "What eviction policy would you use for different types of applications?"
    ]
  },
  {
    id: "messageQueues",
    title: "Message Queues & Event-Driven Architecture",
    description: "Designing systems that communicate through messages and events.",
    keyPoints: [
      "Message Queue Patterns",
      "Publish-Subscribe Model",
      "Event Sourcing",
      "CQRS",
      "Idempotent Consumers"
    ],
    examples: ["Kafka", "RabbitMQ", "AWS SQS"],
    commonQuestions: [
      "Design an event-driven architecture for an e-commerce platform.",
      "How would you ensure exactly-once delivery in a message queue?",
      "When would you use Kafka vs. RabbitMQ?"
    ]
  }
];

// System design interview questions with detailed answers
export const sampleInterviewQuestions = [
  {
    id: "urlShortener",
    title: "Design a URL Shortening Service like TinyURL",
    difficulty: "Medium",
    category: "High-Level",
    description: "Create a service that takes a long URL and returns a shorter, unique URL.",
    requirements: [
      "URL shortening",
      "URL redirection",
      "High availability",
      "Analytics (optional)"
    ],
    sampleAnswer: `
# URL Shortener System Design

## 1. Requirements Clarification

**Functional:**
- Generate a short URL from a long URL
- Redirect to the original URL when the short URL is accessed
- Optional: Custom short URLs
- Optional: Analytics for URL clicks

**Non-functional:**
- High availability
- Low latency for redirection
- URLs should not be easily guessable

## 2. Estimation

- **Traffic**: 100M URLs created per day = 1,160 URLs/second
- **Storage**: 500 bytes per URL pair * 100M = 50GB per day, 18TB per year
- **Bandwidth**: (500 bytes per URL) * (1,160 URLs/sec) = ~580KB/s
- **Cache**: Assuming 20% of URLs generate 80% of traffic, cache ~20% of URLs

## 3. API Design

\`\`\`
POST /api/shorten
    Request: {longUrl: "https://example.com/very/long/url"}
    Response: {shortUrl: "https://tinyurl.com/abc123"}

GET /:shortCode
    Redirects to the original long URL
\`\`\`

## 4. Database Design

**Schema:**
- URL_mapping table:
  - short_code (PK): varchar(10)
  - original_url: varchar(512)
  - created_at: timestamp
  - user_id: bigint (if user accounts exist)
  - click_count: bigint

## 5. System Architecture

- **Web Servers**: Handle HTTP requests
- **Application Servers**: Process logic, generate short codes
- **Database**: Store URL mappings
- **Cache**: Store frequently accessed URLs
- **Load Balancers**: Distribute traffic

## 6. URL Shortening Algorithm

Two main approaches:
1. **Hash-based**: MD5/SHA256 hash of URL, take first 6-8 chars
2. **Counter-based**: Generate an ID, convert to base62 (a-zA-Z0-9)

Base62 encoding gives 62^7 = ~3.5 trillion possibilities with 7 characters.

## 7. Data Partitioning

- **Range-based**: Partition by the first character of short code (not ideal)
- **Hash-based**: Hash the short code to determine the DB partition

## 8. Cache

- Use consistent hashing for distributed cache
- LRU eviction policy
- Cache the most frequently accessed URLs

## 9. Load Balancing

- Round-robin for application servers
- Health checks to ensure server availability
- Sticky sessions if analytics are implemented

## 10. Handling Edge Cases

- **Duplicate URLs**: Check if URL exists before creating new short code
- **URL expiration**: Add TTL if needed
- **Security**: Rate limiting to prevent abuse
`,
  },
  {
    id: "chatSystem",
    title: "Design a Real-time Chat System",
    difficulty: "Hard",
    category: "High-Level",
    description: "Design a scalable real-time chat application like WhatsApp or Slack.",
    requirements: [
      "One-on-one messaging",
      "Group chats",
      "Online/offline status",
      "Message persistence",
      "Media sharing (optional)"
    ],
    sampleAnswer: `
# Real-time Chat System Design

## 1. Requirements Clarification

**Functional:**
- One-on-one messaging
- Group messaging
- Online/offline status
- Message history/persistence
- Media sharing (images, videos, files)
- Notifications
- Read receipts

**Non-functional:**
- Low latency for message delivery
- High availability
- Consistency of message ordering
- Scalability to millions of users

## 2. Estimation

- **DAU**: 50 million
- **Messages per day**: 50M users * 20 messages = 1B messages/day
- **Storage**: 100 bytes per message * 1B = 100GB per day for text
- **Media storage**: ~5% of messages with 200KB attachments = 10TB per day

## 3. API Design

\`\`\`
// WebSocket connection for real-time messaging
ws://chat.example.com/ws?user_id=123&auth_token=xyz

// REST APIs for non-real-time operations
POST /api/messages
    Request: {recipient_id: 456, content: "Hello", type: "text"}
    Response: {message_id: "abc123", timestamp: 1615482123}

GET /api/conversations
    Response: [{id: "conv1", participants: [...], last_message: {...}}]

GET /api/messages?conversation_id=conv1&before=timestamp&limit=50
    Response: [{id: "msg1", sender: {...}, content: "...", timestamp: ...}]
\`\`\`

## 4. Database Design

**Schema:**
- Users table:
  - user_id (PK)
  - username, name, profile_pic, status
  - last_active_at

- Conversations table:
  - conversation_id (PK)
  - type (one-on-one or group)
  - created_at
  - updated_at

- Conversation_participants table:
  - conversation_id (FK)
  - user_id (FK)
  - joined_at
  - role (for group chats)

- Messages table:
  - message_id (PK)
  - conversation_id (FK)
  - sender_id (FK)
  - content
  - type (text, image, video)
  - created_at
  - attachments (or separate table)

- Message_status table:
  - message_id (FK)
  - user_id (FK)
  - status (delivered, read)
  - updated_at

## 5. System Architecture

- **WebSocket servers**: Maintain persistent connections
- **Message service**: Process and route messages
- **Presence service**: Track online/offline status
- **Notification service**: Push notifications
- **Media service**: Handle upload/download of media files
- **API servers**: Handle REST API requests
- **Databases**: Store user data, conversations, messages
- **Cache**: Store recent conversations, messages, user status
- **Message queue**: Buffer messages for offline users, asynchronous processing

## 6. Data Flow

For sending a message:
1. Client connects to WebSocket server
2. Client sends message to server
3. Server validates message
4. Server stores message in database
5. Server publishes message to recipients via WebSockets
6. For offline users, server sends push notification

## 7. Scalability Considerations

- **WebSocket connections**: Use connection pooling, horizontal scaling
- **Message delivery**: Use pub-sub system (e.g., Kafka, Redis)
- **Database scaling**: Shard by conversation_id
- **Caching**: Cache recent conversations and messages

## 8. Additional Components

- **Presence system**: Heartbeats, Redis for fast status updates
- **Read receipts**: Update message_status table
- **Media handling**: CDN for media delivery, object storage for files
- **Search**: Elasticsearch for message history search
`,
  },
  {
    id: "rateLimit",
    title: "Design a Rate Limiter",
    difficulty: "Medium",
    category: "Low-Level",
    description: "Create a system that limits the rate of requests a client can make to an API.",
    requirements: [
      "Limit requests based on user/IP",
      "Configurable limits",
      "Minimal latency overhead",
      "Distributed solution"
    ],
    sampleAnswer: `
# Rate Limiter System Design

## 1. Requirements Clarification

**Functional:**
- Limit API requests based on client identifier (IP, API key, user ID)
- Support different rate limits for different endpoints/services
- Return appropriate error responses when limit exceeded
- Support various time windows (per second, minute, hour, day)

**Non-functional:**
- Low latency overhead (<5ms)
- High availability
- Consistent decisions in distributed environment
- Scalable to handle millions of unique clients

## 2. Rate Limiting Algorithms

### Token Bucket Algorithm
- Each client has a bucket with tokens
- Tokens refill at a fixed rate
- Each request consumes one token
- Requests without tokens are rejected

### Leaky Bucket Algorithm
- Requests enter a queue of fixed size
- Processed at a constant rate
- Excess requests are "leaked" (rejected)

### Fixed Window Counter
- Count requests in fixed time windows
- Simple but can allow bursts at window boundaries

### Sliding Window Log
- Keep timestamp of each request
- Count requests in past time window
- Accurate but higher memory usage

### Sliding Window Counter
- Hybrid approach combining fixed window and sliding window
- Uses weighted average of current and previous windows

## 3. System Architecture

- **Rate Limiter Service**:
  - Standalone service or middleware
  - Tracks request counts per client
  - Makes allow/deny decisions

- **Storage Layer**:
  - In-memory cache (Redis) for counters
  - Persistent storage for configurations

- **Client Identification**:
  - Extract client ID from request (API key, token, IP)
  - Handle IP proxies with X-Forwarded-For

## 4. Data Storage

**Redis Implementation (Token Bucket):**
\`\`\`
FUNCTION checkRateLimit(client_id, endpoint):
    key = client_id + ":" + endpoint
    
    // Get current count and timestamp
    tokens, last_refill = GET key
    if tokens is null:
        tokens = max_tokens
        last_refill = current_time
    
    // Calculate token refill
    current_time = getCurrentTimeMillis()
    time_passed = current_time - last_refill
    refill = time_passed * (refill_rate / 1000)
    current_tokens = min(max_tokens, tokens + refill)
    
    // Check if request can be processed
    if current_tokens >= 1:
        // Consume token
        current_tokens = current_tokens - 1
        SET key (current_tokens, current_time)
        return ALLOW
    else:
        return DENY
\`\`\`

## 5. Distributed Rate Limiting

Challenges:
- Race conditions
- Synchronized clocks
- Consistent view of counters

Solutions:
- Use Redis atomic operations (INCR, EXPIRE)
- Lua scripts for multi-key operations
- Consistent hashing for client distribution
- Cell-based architecture (partition by client ID)

## 6. Rate Limit Response

HTTP Headers:
\`\`\`
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1615582196
Retry-After: 30
\`\`\`

HTTP Status Code: 429 Too Many Requests

## 7. Configuration and Flexibility

- Define rate limits in configuration files or database
- Support for different limit tiers (free, premium)
- Different limits by endpoint criticality
- Override capabilities for emergencies

## 8. Monitoring and Alerts

- Track rate limit hits
- Alert on unusual patterns
- Dashboard for limit adjustment
- Analytics to inform limit setting
`,
  }
];

// Frequently asked system design interview questions
export const commonSystemDesignQuestions = [
  "Design a URL shortening service like TinyURL.",
  "How would you design Twitter's news feed?",
  "Design a real-time chat application like WhatsApp or Slack.",
  "Design a distributed file storage system like Dropbox or Google Drive.",
  "Design a video streaming platform like Netflix or YouTube.",
  "How would you design Instagram or Pinterest?",
  "Design a ride-sharing service like Uber or Lyft.",
  "Design a key-value store like Redis.",
  "Design a web crawler or search engine.",
  "How would you design a notification system?",
  "Design an API rate limiter.",
  "Design a distributed job scheduler.",
  "How would you design a social media timeline?",
  "Design a parking lot system.",
  "Design a distributed cache system.",
  "How would you design an e-commerce website?",
  "Design a recommendation system like Amazon's.",
  "Design a location-based service like Yelp or Foursquare.",
  "How would you design a hotel booking system?",
  "Design a payment system like PayPal or Stripe."
];

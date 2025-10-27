const Sentry = require("@sentry/node");
const { nodeProfilingIntegration } = require("@sentry/profiling-node");
const { execSync } = require("child_process");

const release = execSync('git rev-parse --short HEAD').toString().trim();

Sentry.init({
    dsn: "https://5824f02092262095876460198eec7766@o4508330395828224.ingest.us.sentry.io/4508397504299008",
    integrations: [
        nodeProfilingIntegration(),
    ],
    // Tracing configuration
    tracesSampleRate: 1.0, // Capture 100% of transactions
    autoSessionTracking: true,
    environment: "development",
    release: `everinvite-node@${release}`
});


// Debugging Sentry scope configuration
// Sentry.withScope(scope => {
//     console.log("Sentry scope configured:", scope);
// })


// Start profiling
Sentry.profiler.startProfiler();

// Example: Start a transaction and profile code execution
Sentry.startSpan(
    {
        name: "My First Transaction",
    },
    () => {
        // Code inside this transaction will be wrapped in a span and profiled
        console.log("Transaction is being profiled.");
    }
);

// Stop profiling (optional)
Sentry.profiler.stopProfiler();
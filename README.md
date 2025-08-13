This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Running the Application

This application is designed to work with a local Ollama instance to power the AI chatbot.

### Prerequisites

1.  **Node.js:** Make sure you have Node.js installed.
2.  **Ollama:** You need to have Ollama installed and running on your local machine. You can download it from [ollama.ai](https://ollama.ai/).
3.  **LLM Model:** You need to have a model running with Ollama. You can run a model like `llama2` with the following command:
    ```bash
    ollama run llama2
    ```

### Running Locally

1.  Install the dependencies:
    ```bash
    npm install
    ```
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Deployment

The current setup is for local development only, as it relies on a local Ollama instance. For a production deployment, you would need to use a cloud-based LLM provider.

Here's a general approach to adapt this application for production:

1.  **Choose a cloud-based LLM provider:** You could use services like OpenAI, Cohere, Anthropic, or a hosted version of a model on a platform like Replicate or Hugging Face.
2.  **Update the API route:** You would need to modify the `src/app/api/chat/route.ts` file to use the API of your chosen provider. This would involve:
    *   Installing the necessary client library (e.g., `openai`).
    *   Using API keys to authenticate with the service. You should store these securely as environment variables.
3.  **Deploy to a serverless platform:** Once you've updated the API route, you can deploy the application to a platform like Vercel or Netlify.

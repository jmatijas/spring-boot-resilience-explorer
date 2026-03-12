import React, { useState } from 'react';
import { Shield, RefreshCw, Code, Terminal, ExternalLink, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const CodeBlock = ({ title, code, language = 'java' }: { title: string, code: string, language?: string }) => (
  <div className="bg-zinc-900 rounded-xl overflow-hidden border border-white/10 mb-6">
    <div className="px-4 py-2 border-b border-white/10 bg-zinc-800/50 flex justify-between items-center">
      <span className="text-xs font-mono text-zinc-400">{title}</span>
      <span className="text-[10px] uppercase tracking-wider text-zinc-500">{language}</span>
    </div>
    <pre className="p-4 overflow-x-auto">
      <code className="text-sm font-mono text-zinc-300 leading-relaxed">
        {code}
      </code>
    </pre>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'service' | 'config' | 'yml'>('service');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-emerald-500/30">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Shield className="w-6 h-6 text-emerald-500" />
          </div>
          <span className="text-emerald-500 font-mono text-sm tracking-widest uppercase">Spring Boot 3.4 + Java 21</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-medium text-white tracking-tight mb-6"
        >
          Resilient <span className="text-zinc-500 italic">HTTP Clients</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10"
        >
          An example project demonstrating modern resilience patterns using the new <code className="text-emerald-400">RestClient</code> and Resilience4j for robust request retrying.
        </motion.p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-4 space-y-2">
            <button 
              onClick={() => setActiveTab('service')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'service' ? 'bg-white/5 text-white border border-white/10 shadow-lg' : 'hover:bg-white/5 text-zinc-500'}`}
            >
              <RefreshCw className={`w-4 h-4 ${activeTab === 'service' ? 'text-emerald-500' : ''}`} />
              <span className="font-medium">Retry Service</span>
            </button>
            <button 
              onClick={() => setActiveTab('config')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'config' ? 'bg-white/5 text-white border border-white/10 shadow-lg' : 'hover:bg-white/5 text-zinc-500'}`}
            >
              <Code className={`w-4 h-4 ${activeTab === 'config' ? 'text-emerald-500' : ''}`} />
              <span className="font-medium">RestClient Config</span>
            </button>
            <button 
              onClick={() => setActiveTab('yml')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'yml' ? 'bg-white/5 text-white border border-white/10 shadow-lg' : 'hover:bg-white/5 text-zinc-500'}`}
            >
              <Terminal className={`w-4 h-4 ${activeTab === 'yml' ? 'text-emerald-500' : ''}`} />
              <span className="font-medium">Application Config</span>
            </button>

            <div className="mt-12 p-6 rounded-2xl bg-zinc-900/50 border border-white/5">
              <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Key Features
              </h3>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-zinc-600 shrink-0" />
                  <span>Uses <strong className="text-zinc-300">Spring Boot 3.4</strong> & <strong className="text-zinc-300">Java 21</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-zinc-600 shrink-0" />
                  <span>Fluent <strong className="text-zinc-300">RestClient</strong> API</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-zinc-600 shrink-0" />
                  <span>Exponential Backoff Retry</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 mt-0.5 text-zinc-600 shrink-0" />
                  <span>Graceful Fallback Logic</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Code Display Area */}
          <div className="lg:col-span-8">
            {activeTab === 'service' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <CodeBlock 
                  title="src/main/java/com/example/demo/service/ExternalApiService.java"
                  code={`@Service
public class ExternalApiService {
    private final RestClient restClient;

    public ExternalApiService(RestClient restClient) {
        this.restClient = restClient;
    }

    @Retry(name = "externalApi", fallbackMethod = "fallback")
    public String callFlakyApi() {
        return restClient.get()
                .uri("/status/500,200")
                .retrieve()
                .body(String.class);
    }

    public String fallback(Exception e) {
        return "Fallback response: Service unavailable.";
    }
}`}
                />
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <p className="text-sm text-emerald-200/70">
                    The <code className="text-emerald-400">@Retry</code> annotation automatically handles retries based on the configuration in your YAML file.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'config' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <CodeBlock 
                  title="src/main/java/com/example/demo/config/ClientConfig.java"
                  code={`@Configuration
public class ClientConfig {
    @Bean
    public RestClient restClient(RestClient.Builder builder) {
        return builder
                .baseUrl("https://httpbin.org")
                .build();
    }
}`}
                />
                <p className="text-zinc-500 text-sm italic">
                  RestClient is the new synchronous client introduced in Spring 6.1, replacing RestTemplate.
                </p>
              </motion.div>
            )}

            {activeTab === 'yml' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <CodeBlock 
                  title="src/main/resources/application.yml"
                  language="yaml"
                  code={`resilience4j:
  retry:
    instances:
      externalApi:
        maxAttempts: 3
        waitDuration: 2s
        enableExponentialBackoff: true
        exponentialBackoffMultiplier: 2
        retryExceptions:
          - org.springframework.web.client.HttpServerErrorException`}
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-zinc-900/30">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-zinc-500">
            Built for modern Java development.
          </div>
          <div className="flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
              Spring.io <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

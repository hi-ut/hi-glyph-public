"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import { openApiSpec } from "@/lib/swagger";

export default function SwaggerUIComponent() {
  return (
    <div className="swagger-wrapper">
      <SwaggerUI spec={openApiSpec} />
      <style jsx global>{`
        .swagger-wrapper {
          background: white;
        }
        .swagger-ui .topbar {
          display: none;
        }
        .swagger-ui .info {
          margin: 20px 0;
        }
        .swagger-ui .info .title {
          color: #1e293b;
        }
        .swagger-ui .opblock-tag {
          color: #1e293b;
          border-bottom: 1px solid #e2e8f0;
        }
        .swagger-ui .opblock.opblock-get {
          border-color: #3b82f6;
          background: rgba(59, 130, 246, 0.1);
        }
        .swagger-ui .opblock.opblock-get .opblock-summary-method {
          background: #3b82f6;
        }
        .swagger-ui .opblock.opblock-post {
          border-color: #22c55e;
          background: rgba(34, 197, 94, 0.1);
        }
        .swagger-ui .opblock.opblock-post .opblock-summary-method {
          background: #22c55e;
        }
        .swagger-ui .opblock.opblock-put {
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.1);
        }
        .swagger-ui .opblock.opblock-put .opblock-summary-method {
          background: #f59e0b;
        }
        .swagger-ui .opblock.opblock-delete {
          border-color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }
        .swagger-ui .opblock.opblock-delete .opblock-summary-method {
          background: #ef4444;
        }
        .swagger-ui .btn.execute {
          background-color: #3b82f6;
          border-color: #3b82f6;
        }
        .swagger-ui .btn.execute:hover {
          background-color: #2563eb;
        }
      `}</style>
    </div>
  );
}

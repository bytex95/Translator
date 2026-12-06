import { Component, type ErrorInfo, type ReactNode } from "react";

interface State {
  failed: boolean;
}

/** جلوگیری از صفحهٔ سفید: اگر رندر خطا بدهد، پیام و دکمهٔ بارگذاری مجدد نشان داده می‌شود */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("App crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        dir="rtl"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          background: "#0b2422",
          color: "#fff",
          fontFamily: "Vazirmatn, Tahoma, sans-serif",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>
            مشکلی پیش آمد / Something went wrong
          </h1>
          <p style={{ opacity: 0.7, marginBottom: "20px" }}>
            لطفاً صفحه را دوباره بارگذاری کنید. / Please reload the page.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: "12px 24px",
              borderRadius: "12px",
              border: "none",
              background: "#ddb254",
              color: "#0b2422",
              fontWeight: 800,
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            بارگذاری مجدد / Reload
          </button>
        </div>
      </div>
    );
  }
}

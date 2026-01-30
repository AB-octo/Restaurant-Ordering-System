import React from 'react';

class SimpleErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="h-screen flex flex-col items-center justify-center bg-red-50 p-10 text-center">
                    <h1 className="text-4xl font-black text-red-600 mb-4">Oops! Something went wrong.</h1>
                    <div className="bg-white border-2 border-red-100 rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
                        <p className="text-lg font-bold text-gray-800 mb-4">Error Message:</p>
                        <pre className="bg-red-50 text-red-700 p-6 rounded-2xl overflow-auto text-left text-sm font-mono border border-red-100 mb-6">
                            {this.state.error?.toString()}
                            {"\n\n"}
                            {this.state.error?.stack}
                        </pre>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-red-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
                        >
                            Refresh Application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default SimpleErrorBoundary;

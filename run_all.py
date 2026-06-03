import os
import shutil
import subprocess
import sys
import time
import threading

def run_backend():
    print("[RUNNER] Starting Python Flask backend...")
    # Navigate to backend directory and run app.py
    backend_dir = os.path.join(os.path.dirname(__file__), "backend")
    
    # Check if virtual environment exists
    venv_python = os.path.join(backend_dir, "venv", "Scripts", "python.exe")
    if os.path.exists(venv_python):
        python_cmd = venv_python
    else:
        python_cmd = "python"
        
    app_path = os.path.join(backend_dir, "app.py")
    try:
        subprocess.run([python_cmd, app_path], check=True)
    except KeyboardInterrupt:
        pass
    except Exception as e:
        print(f"[RUNNER ERROR] Backend failed to run: {e}")

def run_frontend():
    print("[RUNNER] Starting TanStack Start frontend...")
    
    # Detect if bun is installed in the system PATH, otherwise fallback to npm
    if shutil.which("bun") is not None:
        pkg_manager = "bun"
    else:
        pkg_manager = "npm"
        
    print(f"[RUNNER] Using package manager: {pkg_manager}")
    
    is_windows = os.name == "nt"
    
    try:
        if pkg_manager == "bun":
            subprocess.run(["bun", "run", "dev"], check=True, shell=is_windows)
        else:
            subprocess.run(["npm", "run", "dev"], check=True, shell=is_windows)
    except KeyboardInterrupt:
        pass
    except Exception as e:
        print(f"[RUNNER ERROR] Frontend failed to run: {e}")

def main():
    print("=" * 60)
    print("      ENGINEERING PORTFOLIO FULL-STACK RUNNER      ")
    print("=" * 60)
    print("This runner launches both the Flask SQLite Backend (Port 5000)")
    print("and the TanStack Start React Frontend in parallel.")
    print("Press Ctrl+C to terminate both servers concurrently.")
    print("-" * 60)

    # Start backend in a daemon thread
    backend_thread = threading.Thread(target=run_backend, daemon=True)
    backend_thread.start()

    # Wait a moment for Flask to initialize
    time.sleep(1.5)

    # Run frontend in main thread (blocks and intercepts KeyboardInterrupt)
    try:
        run_frontend()
    except KeyboardInterrupt:
        print("\n[RUNNER] Shutting down all microservices...")
        sys.exit(0)

if __name__ == "__main__":
    main()

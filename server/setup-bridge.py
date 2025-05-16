#!/usr/bin/env python3
# Setup script for Sonauto AI API Bridge Server (Python version)

import os
import sys
import subprocess
import platform

def check_python_version():
    """Check if Python version is compatible"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 7):
        print(f"Warning: Your Python version is {version.major}.{version.minor}. We recommend 3.7 or higher.")
        return False
    return True

def install_dependencies():
    """Install required Python packages"""
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "websockets", "aiohttp"])
        return True
    except subprocess.CalledProcessError:
        print("Error installing dependencies. Please try manually with:")
        print("pip install websockets aiohttp")
        return False

def create_requirements_file():
    """Create requirements.txt file"""
    with open("requirements.txt", "w") as f:
        f.write("websockets>=10.0\naiohttp>=3.7.4\n")
    print("Created requirements.txt")

def main():
    """Main setup function"""
    print("========================================")
    print("Sonauto AI API Bridge Server Setup (Python)")
    print("========================================")
    print("")
    
    # Check Python version
    is_compatible = check_python_version()
    if not is_compatible:
        proceed = input("Your Python version might not be compatible. Proceed anyway? (y/n): ")
        if proceed.lower() != 'y':
            sys.exit(1)
    
    # Create requirements file
    create_requirements_file()
    
    # Install dependencies
    print("Installing required Python packages...")
    if install_dependencies():
        print("\nSetup complete!")
    
    print("\nTo start the server, run:")
    print("  python server.py")
    print("\nOnce running, select 'Local Server Bridge' as your API method in the Sonauto AI web interface.")
    print("")
    
    # Ask if user wants to start the server now
    start_server = input("Would you like to start the server now? (y/n): ")
    if start_server.lower() == 'y':
        print("Starting server...")
        try:
            # Get the directory where this script is located
            script_dir = os.path.dirname(os.path.abspath(__file__))
            server_script = os.path.join(script_dir, "server.py")
            
            if platform.system() == "Windows":
                os.system(f'start cmd /k "{sys.executable}" "{server_script}"')
            else:  # Unix-like systems
                os.system(f'{sys.executable} "{server_script}"')
        except Exception as e:
            print(f"Error starting server: {e}")
            print("You can start it manually with 'python server.py'")
    else:
        print("You can start the server later with 'python server.py'.")

if __name__ == "__main__":
    main()
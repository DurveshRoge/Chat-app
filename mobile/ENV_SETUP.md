# Environment Variables Setup

## Overview
This document explains how to configure environment variables for the Chat App mobile application.

## Available Environment Variables

- `EXPO_PUBLIC_API_URL`: The URL for the API server (default: http://172.20.10.2:4000)
- `EXPO_PUBLIC_SOCKET_URL`: The URL for the Socket.IO server (default: http://172.20.10.2:4000)

## Configuration Methods

### Method 1: Using .env file (Recommended)

Create a `.env` file in the root of the mobile directory with the following content:

```
EXPO_PUBLIC_API_URL=http://your-server-ip:4000
EXPO_PUBLIC_SOCKET_URL=http://your-server-ip:4000
```

Replace `your-server-ip` with your actual server IP address.

### Method 2: Using Environment Variables

On Windows:
```
setx EXPO_PUBLIC_API_URL http://your-server-ip:4000
setx EXPO_PUBLIC_SOCKET_URL http://your-server-ip:4000
```

On macOS/Linux:
```
export EXPO_PUBLIC_API_URL=http://your-server-ip:4000
export EXPO_PUBLIC_SOCKET_URL=http://your-server-ip:4000
```

## Notes

- For Android emulator, use `10.0.2.2` instead of `localhost` to access the host machine.
- For iOS simulator, use `localhost` or `127.0.0.1`.
- For physical devices, use your computer's IP address on the local network.
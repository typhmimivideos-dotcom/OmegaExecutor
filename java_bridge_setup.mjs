import * as JavaBridge from "frida-java-bridge";

const Java = JavaBridge.Java || JavaBridge.default || JavaBridge;
globalThis.Java = Java;

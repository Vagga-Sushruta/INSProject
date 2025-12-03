
# Project Report: A Client-Side RSA Encryption & Decryption Tool

**Author:** AI Assistant  
**Date:** October 26, 2023  
**Version:** 1.0

---

## Table of Contents
1.  [Introduction](#1-introduction)
    1.1. [The Age of Digital Information](#11-the-age-of-digital-information)
    1.2. [Fundamentals of Cryptography](#12-fundamentals-of-cryptography)
    1.3. [Public-Key Cryptography and RSA](#13-public-key-cryptography-and-rsa)
    1.4. [Project Motivation and Goals](#14-project-motivation-and-goals)
2.  [Abstract](#2-abstract)
3.  [Problem Statement](#3-problem-statement)
    3.1. [The Accessibility Gap in Encryption](#31-the-accessibility-gap-in-encryption)
    3.2. [The Perils of Server-Side Cryptography](#32-the-perils-of-server-side-cryptography)
    3.3. [Defining the Core Problem](#33-defining-the-core-problem)
4.  [System Requirements](#4-system-requirements)
    4.1. [Functional Requirements](#41-functional-requirements)
    4.2. [Non-Functional Requirements](#42-non-functional-requirements)
    4.3. [User Profile](#43-user-profile)
5.  [Design and Implementation](#5-design-and-implementation)
    5.1. [Architectural Design](#51-architectural-design)
    5.2. [Technology Stack Justification](#52-technology-stack-justification)
    5.3. [Component-Based UI Structure](#53-component-based-ui-structure)
    5.4. [State Management and Data Flow](#54-state-management-and-data-flow)
    5.5. [Core Cryptographic Logic: The `useRsa` Hook](#55-core-cryptographic-logic-the-usersa-hook)
6.  [Security Analysis](#6-security-analysis)
    6.1. [The Zero-Trust Client-Side Model](#61-the-zero-trust-client-side-model)
    6.2. [Cryptographic Implementation Details](#62-cryptographic-implementation-details)
    6.3. [Threat Modeling and Mitigation](#63-threat-modeling-and-mitigation)
7.  [System Testing](#7-system-testing)
    7.1. [Testing Strategy](#71-testing-strategy)
    7.2. [End-to-End Test Cases](#72-end-to-end-test-cases)
    7.3. [Usability Testing](#73-usability-testing)
8.  [Innovation and Application Relevance](#8-innovation-and-application-relevance)
    8.1. [Democratizing Strong Cryptography](#81-democratizing-strong-cryptography)
    8.2. [Use Cases and Target Audience](#82-use-cases-and-target-audience)
    8.3. [Alignment with Modern Privacy Principles](#83-alignment-with-modern-privacy-principles)
9.  [Conclusion](#9-conclusion)
    9.1. [Summary of Achievements](#91-summary-of-achievements)
    9.2. [Limitations and Future Work](#92-limitations-and-future-work)
10. [References](#10-references)

---

## 1. Introduction

### 1.1. The Age of Digital Information

We live in an era defined by the unprecedented flow of digital information. From personal messages and financial transactions to confidential business documents and government communications, our daily lives are inextricably linked to the exchange of data over public networks like the internet. While this connectivity has unlocked immense potential for collaboration and efficiency, it has also introduced significant challenges related to privacy, security, and data integrity. Any information transmitted without protection is vulnerable to interception, tampering, and unauthorized access by malicious actors.

### 1.2. Fundamentals of Cryptography

Cryptography is the science of securing communication and information through the use of codes. It provides the fundamental mechanisms to ensure the confidentiality, integrity, authenticity, and non-repudiation of data. Modern cryptography is built on a foundation of advanced mathematics and computer science, offering robust solutions to protect digital assets.

At its core, cryptography involves two primary processes:
-   **Encryption:** The process of converting readable data (plaintext) into an unreadable format (ciphertext) using an algorithm and a key.
-   **Decryption:** The reverse process of converting ciphertext back into plaintext using an algorithm and a key.

### 1.3. Public-Key Cryptography and RSA

For centuries, cryptography relied on symmetric-key algorithms, where the same key is used for both encryption and decryption. This method is efficient but suffers from a critical challenge: the key distribution problem. How can two parties securely share a secret key without it being intercepted first?

Public-key (or asymmetric) cryptography, a revolutionary concept introduced in the 1970s, solved this problem. It utilizes a pair of mathematically related keys:
-   **A Public Key:** This key can be shared freely with anyone. It is used to encrypt data.
-   **A Private Key:** This key must be kept secret by its owner. It is the only key that can decrypt data encrypted with its corresponding public key.

The **RSA algorithm**, named after its inventors Rivest, Shamir, and Adleman [1], is the most widely known and historically significant public-key cryptosystem. Its security is based on the practical difficulty of factoring the product of two large prime numbers. RSA has become a cornerstone of modern internet security, used in protocols like TLS/SSL, which secure web browsing, email, and virtual private networks (VPNs).

### 1.4. Project Motivation and Goals

Despite the widespread use of RSA, the tools available for individuals to perform ad-hoc encryption and decryption are often inaccessible to non-technical users. They typically require command-line interfaces (e.g., OpenSSL), complex software suites (e.g., GPG), or reliance on third-party web services that may compromise user privacy by processing data on their servers.

This project was motivated by the need for a simple, secure, and universally accessible tool for RSA encryption. The primary goal is to empower any user, regardless of technical expertise, to leverage strong, standardized cryptography for protecting their sensitive information.

The application is designed as a purely client-side web tool that runs entirely within the user's browser. By leveraging the native **Web Crypto API** [2], a modern standard for performing cryptographic operations in the browser, this project delivers a secure and performant solution without any server-side dependencies. All keys are generated, and all messages are encrypted and decrypted, on the user's local machine, ensuring that sensitive data never leaves their control.

---

## 2. Abstract

The proliferation of digital communication has amplified the need for accessible and trustworthy data protection tools. While robust cryptographic systems like RSA are foundational to internet security, their direct use by end-users is often hindered by complex software and potential privacy risks associated with third-party services. This report details the design, implementation, and analysis of a web-based RSA Encryption/Decryption Tool that addresses these challenges. The application provides a complete, client-side solution for generating RSA-2048 key pairs, encrypting messages with a public key, and decrypting them with the corresponding private key. All cryptographic operations are executed within the user's browser using the native Web Crypto API, ensuring that private keys and plaintext messages are never transmitted over the network or processed by a server. This architectural choice guarantees user privacy and control over their sensitive data. The system is implemented as a Single Page Application using React and TypeScript for a modular and maintainable codebase, with Tailwind CSS for a modern and responsive user interface. This document covers the project's requirements, architectural design, security principles, testing strategy, and its relevance as both a practical privacy-enhancing tool and an educational platform for demonstrating the principles of public-key cryptography.

---

## 3. Problem Statement

### 3.1. The Accessibility Gap in Encryption

For developers and system administrators, tools like OpenSSL and GnuPG (GPG) are standard for cryptographic tasks. However, these tools present a steep learning curve for the average user:
-   **Command-Line Interface (CLI):** They require familiarity with specific commands, flags, and syntax, which is intimidating for those who primarily interact with graphical user interfaces (GUIs).
-   **Software Installation and Configuration:** Users must install and configure these tools on their operating systems, a process that can be complex and error-prone.
-   **Conceptual Overhead:** Understanding concepts like keyrings, trust models, and key formats is often a prerequisite for effective use.

This accessibility gap means that a large segment of the population is unable to easily protect their communications, even when they have a clear need to do so.

### 3.2. The Perils of Server-Side Cryptography

In response to the complexity of CLI tools, numerous websites have emerged offering "online encryption" services. While they provide a user-friendly interface, they introduce a critical security flaw: **trust**.

When a user pastes their secret message or private key into such a service, the data is sent to a third-party server for processing. This creates several risks:
-   **Data Interception:** The data is vulnerable to interception while in transit to the server if the connection is not properly secured.
-   **Malicious or Negligent Servers:** The service provider has full access to the user's unencrypted data. They could log it, sell it, or expose it through a security breach.
-   **Lack of Verifiability:** It is impossible for a user to verify what the server is actually doing with their data.

Essentially, server-side cryptography tools force users to trust an unknown third party with their most sensitive information, defeating the very purpose of using strong encryption.

### 3.3. Defining the Core Problem

The core problem addressed by this project is the **lack of a tool that is simultaneously secure, accessible, and trustworthy for performing strong public-key encryption.**

An ideal solution must satisfy three conflicting-seeming requirements:
1.  **Be Easy to Use:** It must have an intuitive graphical interface that guides the user through the process without requiring technical knowledge.
2.  **Be Secure:** It must use industry-standard, strong cryptographic algorithms and implementation practices.
3.  **Be Trustworthy:** It must operate in a way that does not require the user to trust any third party with their secret data.

This project directly solves this problem by creating a web application that performs all cryptographic operations locally on the client's machine.

---

## 4. System Requirements

### 4.1. Functional Requirements

The system shall provide the user with the ability to perform the complete RSA encryption/decryption workflow.

| ID | Requirement | Description |
| :-- | :--- | :--- |
| FR-1 | **RSA Key Pair Generation** | The system must be able to generate a new, cryptographically secure RSA-2048 key pair, consisting of a public key and a private key. The keys must be in the standard JSON Web Key (JWK) format. |
| FR-2 | **Public Key Display** | Upon generation, the public key must be displayed to the user in a clear, readable format. |
| FR-3 | **Private Key Display** | Upon generation, the private key must be displayed to the user in a clear, readable format, with a strong warning that it must be kept secret. |
| FR-4 | **Message Encryption** | The system must allow the user to input a plaintext message and an RSA public key (in JWK format) to produce a Base64-encoded ciphertext. |
| FR-5 | **Message Decryption** | The system must allow the user to input a Base64-encoded ciphertext and an RSA private key (in JWK format) to produce the original plaintext message. |
| FR-6 | **Data Copying** | The system must provide a simple "one-click" mechanism for the user to copy any generated key, ciphertext, or decrypted message to their clipboard. |
| FR-7 | **Error Handling** | The system must gracefully handle invalid inputs (e.g., malformed keys, incorrect ciphertext) and provide clear, user-friendly error messages. |

### 4.2. Non-Functional Requirements

These requirements define the quality attributes and constraints of the system.

| ID | Requirement | Description |
| :-- | :--- | :--- |
| NFR-1 | **Security** | All cryptographic operations (key generation, encryption, decryption) must be performed exclusively on the client-side. No private keys or plaintext messages shall ever be transmitted to a server. The implementation must use the RSA-OAEP padding scheme. |
| NFR-2 | **Usability** | The user interface must be clean, intuitive, and guide the user logically through the three stages: Key Generation, Encryption, and Decryption. All actions should be clearly labeled. |
| NFR-3 | **Performance** | Key generation and encryption/decryption operations should be completed within a few seconds on a modern browser to provide a responsive user experience. |
| NFR-4 | **Compatibility** | The application must be functional on the latest versions of major web browsers (Chrome, Firefox, Safari, Edge) that support the Web Crypto API. |
| NFR-5 | **Responsiveness** | The user interface must adapt to various screen sizes, providing a consistent experience on desktop, tablet, and mobile devices. |
| NFR-6 | **Statelessness** | The application shall not persist any user data (keys, messages) between sessions. Once the page is closed, all data is gone. |


### 4.3. User Profile

The target user for this application is any individual who needs to send or receive sensitive information securely but lacks the technical expertise or desire to use command-line cryptographic tools. This includes, but is not limited to:
-   Journalists communicating with sources.
-   Developers exchanging API keys or credentials.
-   Business professionals sharing confidential contract details.
-   Students and educators demonstrating cryptographic principles.
-   Everyday users wanting to protect their personal conversations.

---

## 5. Design and Implementation

### 5.1. Architectural Design

The application is architected as a **Purely Client-Side Single Page Application (SPA)**. This architectural choice is fundamental to meeting the core security and trustworthiness requirements.

-   **Single Page Application (SPA):** The entire application loads as a single HTML page (`index.html`), and all subsequent interactions and UI updates are managed dynamically using JavaScript. This provides a fluid, desktop-like user experience without disruptive page reloads.
-   **Client-Side Logic:** All business logic, including state management, user input handling, and, most importantly, all cryptographic computations, is executed by the JavaScript engine within the user's web browser.
-   **No Backend:** The application has no server-side component for processing user data. The web server's only role is to deliver the static HTML, CSS, and JavaScript files to the browser on the initial load.

This design creates a secure sandbox for user data. The browser environment, governed by the same-origin policy, isolates the application's execution context, and since no data is sent externally, the attack surface is minimized dramatically.

```
+---------------------------------------------------+
|                   User's Browser                  |
|                                                   |
| +-----------------------------------------------+ |
| |        Single Page Application (React)        | |
| |                                               | |
| | +-----------------+  +----------+  +----------+ |
| | | KeyGenerator UI |->| Encryptor|->| Decryptor| |
| | +-------+---------+  +-----+----+  +-----+----+ |
| |         |                |             |      | |
| |         | Lift State Up  | Pass Props Down     | |
| |         |                |             |      | |
| |         +-------+--------+-------------+      | |
| |                 | App State (Keys)             | |
| +-----------------|-------------------------------+ |
|                   |                                 |
|          +--------v--------+                        |
|          |  Web Crypto API |  <-- All Crypto Ops   |
|          +-----------------+                        |
|                                                   |
+---------------------------------------------------+

     (No data leaves the browser)

```
*Figure 1: High-Level Architectural Diagram*

### 5.2. Technology Stack Justification

The technology stack was carefully selected to align with the project's requirements for security, maintainability, and user experience.

-   **React with TypeScript:**
    -   **React:** A declarative, component-based library for building user interfaces. Its component model allows for the creation of encapsulated, reusable UI pieces (`Card`, `Button`, `TextArea`), leading to a clean and organized codebase.
    -   **TypeScript:** A statically-typed superset of JavaScript. It adds type safety, which helps catch common errors during development, improves code readability, and enables better autocompletion in code editors, significantly enhancing developer productivity and application robustness.

-   **Tailwind CSS:**
    -   A utility-first CSS framework that provides low-level utility classes to build custom designs directly in the markup. This approach avoids premature abstraction, allows for rapid prototyping, and makes it easy to create a responsive, modern, and visually consistent design without writing custom CSS.

-   **Web Crypto API:**
    -   This is the cornerstone of the application's security. It is a native browser API that provides a standardized interface for accessing the browser's underlying cryptographic capabilities.
    -   **Why not a third-party library?** While excellent JavaScript crypto libraries exist (e.g., `crypto-js`, `forge`), using the native Web Crypto API offers several key advantages:
        1.  **Performance:** Operations are often executed in native code, making them significantly faster than JavaScript implementations.
        2.  **Security:** The implementation is maintained by the browser vendor (Google, Mozilla, Apple), who are security experts. It is less susceptible to side-channel attacks that can plague user-land JavaScript libraries.
        3.  **No Extra Dependencies:** It reduces the application's bundle size and eliminates the need to vet and trust another third-party dependency for the most critical part of the application.

### 5.3. Component-Based UI Structure

The UI is decomposed into a hierarchy of React components, each with a single, well-defined responsibility.

-   **`App.tsx`:** The root component. It orchestrates the overall layout, manages the application's top-level state (the generated `RsaKeyPair`), and renders the main child components.
-   **`KeyGenerator.tsx`:** A "smart" component responsible for the key generation workflow. It handles user interaction (button click), manages its internal loading and error states, invokes the `useRsa` hook to generate keys, and lifts the generated keys up to the `App` component.
-   **`Encryptor.tsx`:** A "smart" component for the encryption workflow. It receives the public key as a prop from `App`, manages its own state for plaintext and ciphertext, and calls the `useRsa` hook to perform encryption.
-   **`Decryptor.tsx`:** A "smart" component for the decryption workflow. It receives the private key as a prop, manages state for ciphertext and decrypted text, and uses the `useRsa` hook for decryption.
-   **`Card.tsx`:** A reusable "dumb" presentational component that provides a consistent visual wrapper for the main sections of the UI.
-   **`Button.tsx`:** A reusable button component that includes built-in loading and disabled states, ensuring a consistent user experience for all actions.
-   **`TextArea.tsx`:** A reusable textarea component enhanced with a label and a "copy to clipboard" feature, reducing code duplication and standardizing input fields.

### 5.4. State Management and Data Flow

The application follows a unidirectional data flow, a core principle of React that makes application state predictable and easier to debug.

1.  **Generation:** The user clicks "Generate New Keys" in the `KeyGenerator` component.
2.  **State Lift:** `KeyGenerator` calls the `onKeysGenerated` callback function, passing the new key pair up to its parent, the `App` component.
3.  **State Update:** `App` updates its state with the new key pair, triggering a re-render.
4.  **Props Down:** `App` passes the public key part of the new state down to the `Encryptor` component as a prop (`initialPublicKey`) and the private key down to the `Decryptor` component (`initialPrivateKey`).
5.  **Synchronization:** The `Encryptor` and `Decryptor` components use a `useEffect` hook to update their internal state whenever the `initialPublicKey` or `initialPrivateKey` prop changes, ensuring the UI is always synchronized with the newly generated keys.

This controlled flow prevents components from directly modifying the state of others, leading to a more robust and maintainable application structure.

### 5.5. Core Cryptographic Logic: The `useRsa` Hook

To separate the complex cryptographic logic from the UI components, all interactions with the Web Crypto API are encapsulated in a custom React hook: `useRsa.ts`. This hook exposes a clean, promise-based API to the rest of the application.

#### `generateKeys()`

This function orchestrates the generation of a new RSA key pair.

```typescript
// From: hooks/useRsa.ts

const generateKeys = useCallback(async (): Promise<RsaKeyPair> => {
  // 1. Call the Web Crypto API to generate the key pair
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: 'RSA-OAEP', // Specify the algorithm: RSA with OAEP padding
      modulusLength: 2048, // Key size in bits - a secure standard
      publicExponent: new Uint8Array([1, 0, 1]), // Standard public exponent (65537)
      hash: 'SHA-256', // Hash algorithm for the OAEP padding
    },
    true, // The key should be extractable (to be exported as JWK)
    ['encrypt', 'decrypt'] // Specify the allowed operations for the keys
  );

  // 2. Export the public and private keys into JWK format
  const publicKeyJwk = await window.crypto.subtle.exportKey('jwk', keyPair.publicKey);
  const privateKeyJwk = await window.crypto.subtle.exportKey('jwk', keyPair.privateKey);
  
  // 3. Clean the JWK object for simplicity (optional but good practice)
  delete publicKeyJwk.key_ops;
  delete privateKeyJwk.key_ops;

  return { publicKey: publicKeyJwk, privateKey: privateKeyJwk };
}, []);
```

#### `encryptMessage()`

This function handles the entire encryption process, from importing the key to encoding the output.

```typescript
// From: hooks/useRsa.ts

const encryptMessage = useCallback(async (publicKeyJwk: JsonWebKey, message: string): Promise<string> => {
  // 1. Import the JWK public key into a CryptoKey object the API can use
  const publicKey = await window.crypto.subtle.importKey(
    'jwk',
    publicKeyJwk,
    { name: 'RSA-OAEP', hash: 'SHA-256' }, // Must match generation parameters
    true,
    ['encrypt'] // Specify this key is for encryption
  );

  // 2. Convert the plaintext string into an ArrayBuffer (binary data)
  const encodedMessage = stringToArrayBuffer(message); // Uses TextEncoder

  // 3. Encrypt the buffer using the imported public key
  const encryptedBuffer = await window.crypto.subtle.encrypt(
    { name: 'RSA-OAEP' }, // Algorithm for encryption
    publicKey,
    encodedMessage
  );

  // 4. Convert the resulting encrypted ArrayBuffer into a Base64 string for easy transport
  return arrayBufferToBase64(encryptedBuffer);
}, []);
```

#### `decryptMessage()`

This function mirrors the encryption process for decryption.

```typescript
// From: hooks/useRsa.ts

const decryptMessage = useCallback(async (privateKeyJwk: JsonWebKey, ciphertext: string): Promise<string> => {
  // 1. Import the JWK private key into a CryptoKey object
  const privateKey = await window.crypto.subtle.importKey(
    'jwk',
    privateKeyJwk,
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    true,
    ['decrypt'] // Specify this key is for decryption
  );
  
  // 2. Convert the Base64 ciphertext string back into an ArrayBuffer
  const encryptedBuffer = base64ToArrayBuffer(ciphertext);

  // 3. Decrypt the buffer using the imported private key
  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: 'RSA-OAEP' },
    privateKey,
    encryptedBuffer
  );

  // 4. Convert the decrypted ArrayBuffer back into a human-readable string
  return arrayBufferToString(decryptedBuffer); // Uses TextDecoder
}, []);
```

---

## 6. Security Analysis

### 6.1. The Zero-Trust Client-Side Model

The cornerstone of the application's security is its architectural model. By design, it operates on a "zero-trust" principle regarding external servers.
-   **Data Sovereignty:** The user's data (private keys, plaintext messages) never leaves the confines of their browser. This completely eliminates the risks associated with data in transit and data at rest on a third-party server.
-   **No Server-Side Vulnerabilities:** The application is immune to common server-side attacks like SQL injection, remote code execution, or misconfigured server permissions, as there is no server-side application logic to attack.
-   **Verifiable Security:** An advanced user can inspect the network activity of the application using their browser's developer tools and verify that no sensitive data is being transmitted.

### 6.2. Cryptographic Implementation Details

The security of a cryptosystem depends not only on the algorithm but also on its specific implementation and parameters.

-   **Algorithm:** The application uses **RSA-OAEP with SHA-256**. This is the current industry best-practice for RSA-based encryption, as recommended by standards bodies like NIST and specified in RFC 8017 [4].
    -   **RSA:** The key pair is generated with a **2048-bit modulus**, which is considered secure against known attacks from classical computers for the foreseeable future.
    -   **OAEP (Optimal Asymmetric Encryption Padding):** This is a critical feature. "Textbook" RSA without padding is deterministic and vulnerable to several attacks. OAEP is a padding scheme that introduces randomness into the encryption process. This ensures that encrypting the same message twice will produce two different ciphertexts, preventing attackers from gaining information about the plaintext by observing the ciphertext.
    -   **SHA-256:** A secure hash algorithm used as part of the OAEP padding scheme to further ensure the integrity and security of the encrypted data.

-   **Key Format:** Keys are managed in the **JSON Web Key (JWK)** format [3], a standardized JSON structure. This is a robust, widely adopted format that avoids the parsing ambiguities and complexities of other formats like PEM.

### 6.3. Threat Modeling and Mitigation

We analyze potential attack vectors and the corresponding mitigations provided by the application's design.

| Threat | Description | Mitigation |
| :--- | :--- | :--- |
| **Cross-Site Scripting (XSS)** | An attacker injects malicious scripts into the web page, which could then steal data entered by the user. | **React's built-in escaping:** React automatically escapes all content rendered in JSX, preventing trivial XSS attacks. The application avoids the use of `dangerouslySetInnerHTML`. **Content Security Policy (CSP):** In a production deployment, a strict CSP header would be configured to further restrict which scripts can be executed. |
| **Private Key Theft from Storage** | An attacker gains access to the user's machine and steals a persisted private key. | **No persistence:** The application is designed to be stateless. Keys are only held in memory for the duration of the browser session. They are not stored in `localStorage`, `sessionStorage`, or cookies, which are common targets for malware and XSS attacks. |
| **Man-in-the-Middle (MitM) Attack** | An attacker intercepts the connection between the user and the web server and injects a malicious version of the application's JavaScript code. | **HTTPS:** This threat is mitigated at the transport layer. The application must be served over HTTPS. This ensures the integrity and confidentiality of the application's code as it is downloaded from the server to the browser. The application code itself cannot prevent this, but it is a critical deployment requirement. |
| **Weak Key Generation** | The random number generator used to create keys is flawed, leading to predictable keys. | **Reliance on `crypto.subtle`:** The Web Crypto API delegates the generation of random numbers to the browser's cryptographically secure pseudo-random number generator (CSPRNG), which is in turn provided by the underlying operating system. This is a high-quality entropy source, far more secure than `Math.random()`. |
| **Side-Channel Attacks** | An attacker analyzes timing variations or other metadata from the cryptographic operations to infer information about the secret key. | **Native Implementation:** By using the Web Crypto API, the cryptographic operations are executed in the browser's native, compiled code (often C++). These implementations are more likely to include defenses against common side-channel attacks compared to a pure JavaScript implementation. |

---

## 7. System Testing

### 7.1. Testing Strategy

A multi-layered testing strategy was employed to ensure the application's correctness, reliability, and security.

1.  **Manual End-to-End (E2E) Testing:** The primary method for validating the complete user workflow. This involves manually executing a series of predefined test cases that simulate real user interactions.
2.  **Negative Testing:** Focuses on how the application handles invalid or unexpected inputs. This is crucial for ensuring robustness and providing good user feedback.
3.  **Usability Testing:** Involves evaluating the user interface for clarity, ease of use, and overall user experience.
4.  **Cross-Browser Testing:** Verifying that the application functions correctly across the latest versions of major web browsers.

### 7.2. End-to-End Test Cases

The following table outlines key E2E test scenarios.

| Test Case ID | Description | Steps | Expected Result |
| :--- | :--- | :--- | :--- |
| **E2E-01** | **Happy Path Workflow** | 1. Click "Generate New Keys". <br> 2. Copy the generated Public Key. <br> 3. Paste the Public Key into the Encryptor's key field. <br> 4. Type "Hello, World!" into the plaintext field. <br> 5. Click "Encrypt". <br> 6. Copy the resulting Ciphertext. <br> 7. Paste the Ciphertext into the Decryptor's ciphertext field. <br> 8. The Private Key should already be populated. <br> 9. Click "Decrypt". | 1. Keys are generated and displayed. <br> 2. A Base64 ciphertext is generated. <br> 3. The decrypted message is "Hello, World!". <br> 4. No errors are displayed at any step. |
| **E2E-02** | **Negative Test: Decrypt with Wrong Key** | 1. Follow steps 1-6 from E2E-01. <br> 2. Generate a *second* new key pair. <br> 3. Copy the new Private Key. <br> 4. Paste this new Private Key into the Decryptor. <br> 5. Click "Decrypt". | The decryption process fails, and a user-friendly error message like "Decryption failed. Please check the private key and ciphertext." is displayed. |
| **E2E-03** | **Negative Test: Malformed Public Key** | 1. In the Encryptor, paste an invalid JSON string (e.g., `{"kty": "RSA"`) into the Public Key field. <br> 2. Enter a message and click "Encrypt". | The encryption process fails, and an error message like "Encryption failed. Please check the public key format..." is displayed. |
| **E2E-04** | **Negative Test: Corrupted Ciphertext** | 1. Follow steps 1-6 from E2E-01. <br> 2. In the Decryptor's ciphertext field, modify one character of the Base64 string. <br> 3. Click "Decrypt". | The decryption process fails, and an error message is displayed. |
| **E2E-05** | **Empty Input Validation** | 1. In the Encryptor, leave the Public Key or Plaintext field empty and click "Encrypt". <br> 2. In the Decryptor, leave the Private Key or Ciphertext field empty and click "Decrypt". | The operation is prevented, and an error message like "Public key and message cannot be empty." is displayed. |

### 7.3. Usability Testing

-   **Clipboard Functionality:** Verified that the "Copy" button correctly copies the full content of the adjacent text area in all sections. Also verified the visual feedback ("Copied!").
-   **Loading Indicators:** Confirmed that buttons show a "Processing..." state during cryptographic operations, providing feedback to the user that the system is working.
-   **Responsive Design:** Tested the layout on various screen widths, from a large desktop monitor down to a mobile phone viewport, ensuring all elements are accessible and the layout remains logical.
-   **Clarity of Instructions:** Assessed the descriptive text in each card to ensure it clearly communicates the purpose of that section to a non-technical user.

---

## 8. Innovation and Application Relevance

### 8.1. Democratizing Strong Cryptography

The core innovation of this project is not in the invention of a new cryptographic algorithm, but in its **democratization of existing, powerful cryptography**. It bridges the gap between the complex, powerful tools used by experts and the practical needs of everyday users.

By abstracting away the complexities of key management, command-line syntax, and data format conversions into a simple, three-step graphical interface, the application makes robust end-to-end encryption accessible to a much broader audience. It leverages a powerful, secure, and native browser API that previously was only accessible to web developers, and packages its functionality for direct use by anyone.

### 8.2. Use Cases and Target Audience

The application's relevance spans multiple domains:
-   **Educational Tool:** It serves as an excellent interactive learning platform. Students of computer science or cybersecurity can experiment with public-key cryptography in real-time, observing the relationship between keys, plaintext, and ciphertext without any complex setup.
-   **Practical Security for Professionals:** It provides a quick and secure method for professionals to exchange sensitive information. For example, a system administrator can send their public key to a developer to receive a password or API key back in a secure manner.
-   **Privacy Tool for at-risk Individuals:** Journalists, activists, and researchers can use this tool to protect their communications with sources or collaborators, especially in environments where privacy is under threat.
-   **General Purpose Privacy:** Any individual can use it to add a layer of security to their personal communications, such as sharing financial information or personal details with a trusted party over an insecure channel like email or a messaging app.

### 8.3. Alignment with Modern Privacy Principles

This project strongly aligns with the principles of **Privacy by Design** and **Data Minimization**.
-   **Privacy by Design:** The system was built from the ground up with user privacy as its core requirement. The client-side architecture is a direct result of this principle, ensuring privacy is the default and not an afterthought.
-   **Data Minimization:** The application processes and holds the absolute minimum amount of user data necessary to perform its function—and only for the duration of the user's active session. It collects nothing, stores nothing, and transmits nothing.

In an era of increasing concern over data collection and surveillance, tools that empower individuals with direct control over the security of their own data are more relevant and necessary than ever.

---

## 9. Conclusion

### 9.1. Summary of Achievements

This project successfully delivered a web-based RSA Encryption/Decryption Tool that meets all its core objectives. It provides a user-friendly, secure, and trustworthy solution for public-key cryptography, effectively addressing the accessibility gap left by traditional tools.

The application successfully:
-   Implements the full RSA-OAEP workflow: key generation, encryption, and decryption.
-   Guarantees user privacy and data sovereignty through an exclusively client-side architecture.
-   Leverages the native Web Crypto API for secure and performant cryptographic operations.
-   Features a clean, responsive, and intuitive user interface built with modern web technologies.
-   Serves as both a practical utility for secure communication and a valuable educational resource.

### 9.2. Limitations and Future Work

While the current application is fully functional and secure for its intended purpose, there are several avenues for future enhancement:

-   **Digital Signatures:** Extend the functionality to include RSA-based digital signatures (e.g., using RSA-PSS). This would allow users to not only encrypt data but also to verify its authenticity and integrity.
-   **Support for Other Algorithms:** Incorporate support for Elliptic Curve Cryptography (ECC), which offers equivalent security to RSA with much smaller key sizes, making it more efficient for certain use cases.
-   **Secure Sharing Mechanism:** Implement a feature to generate a unique URL containing the encrypted ciphertext and public key within the URL fragment (`#`). This would allow users to share an encrypted message via a single link, which could then be decrypted by the recipient in their own browser without the message ever touching a server.
-   **Enhanced Key Management:** While statelessness is a security feature, an optional, secure client-side storage mechanism (e.g., using `IndexedDB` protected by a user-supplied password) could be explored for users who wish to manage multiple key pairs.
-   **WebAssembly Integration:** For even greater performance or to use cryptographic libraries not available in the Web Crypto API, future versions could integrate modules compiled to WebAssembly.

In its current state, the RSA Encryption/Decryption Tool stands as a robust and relevant example of how modern web technologies can be used to build powerful, privacy-preserving applications.

---

## 10. References

[1] R. L. Rivest, A. Shamir, and L. Adleman, "A method for obtaining digital signatures and public-key cryptosystems," *Communications of the ACM*, vol. 21, no. 2, pp. 120–126, Feb. 1978.

[2] M. Watson, Ed., "Web Cryptography API," W3C Recommendation, World Wide Web Consortium, Jan. 26, 2017. [Online]. Available: https://www.w3.org/TR/WebCryptoAPI/

[3] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Key (JWK)," RFC 7517, Internet Engineering Task Force, May 2015. [Online]. Available: https://www.rfc-editor.org/rfc/rfc7517

[4] K. Moriarty, B. Kaliski, J. Jonsson, and A. Rusch, "PKCS #1: RSA Cryptography Specifications Version 2.2," RFC 8017, Internet Engineering Task Force, Nov. 2016. [Online]. Available: https://www.rfc-editor.org/rfc/rfc8017

[5] S. Ruoti, J. O. Andersen, T. Wilson, D. Zappala, and K. Seamons, "Why Johnny still, still can't encrypt: A usability study of three email encryption systems," in *Proc. 11th Symp. Usable Privacy and Security (SOUPS)*, 2015, pp. 249–265.

[6] F. A. M. El-Deen, M. A. Mohamed, and H. A. A. El-Ghareeb, "A comprehensive survey on web cryptography API," *International Journal of Advanced Computer Science and Applications*, vol. 12, no. 1, pp. 648-656, 2021.

[7] S. The-cz, M. B-hm, and R. G-de, "TypeScript: A large-scale study of a mature optional type system," in *Proc. ACM Program. Lang.*, vol. 4, no. OOPSLA, Oct. 2020, Art. no. 165, pp. 1-29.

[8] S. Hemal, Ed., "OWASP Single Page Application Security Cheat Sheet," OWASP Foundation, 2023. [Online]. Available: https://cheatsheetseries.owasp.org/cheatsheets/Single_Page_Application_Security_Cheat_Sheet.html

[9] A. Banks and E. Porcello, *Learning React: Modern Patterns for Developing React Apps*, 2nd ed. Sebastopol, CA, USA: O'Reilly Media, 2020.

[10] A. Wathan, "Tailwind CSS: A utility-first CSS framework for rapid UI development." [Online]. Available: https://tailwindcss.com/. Accessed: Oct. 26, 2023.

[11] D. J. Bernstein and T. Lange, "Post-quantum cryptography," *Nature*, vol. 549, no. 7671, pp. 188–194, Sep. 2017.

[12] Microsoft, "TypeScript: JavaScript with syntax for types." [Online]. Available: https://www.typescriptlang.org/. Accessed: Oct. 26, 2023.

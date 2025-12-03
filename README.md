# RSA Encryption/Decryption Tool: Project Overview

This document provides a comprehensive overview of the RSA Encryption/Decryption web application, covering its purpose, design, security, and relevance.

---

### 1. Problem Understanding & Requirements

This phase ensures a clear understanding of user needs and expectations, establishes a shared vision for the project, and serves as a foundation to prevent misunderstandings and scope creep, ultimately increasing the likelihood of delivering a successful application.

#### Problem Statement
In today's digital world, there is a frequent need to exchange sensitive information securely. While many tools exist for this purpose, they often require software installation (e.g., GPG, OpenSSL), command-line knowledge, or trusting a third-party server with unencrypted data. This creates a barrier for non-technical users and introduces potential security risks.

The core problem is the lack of an accessible, trustworthy, and easy-to-use tool for performing strong public-key encryption directly.

#### Core Requirements
To address this problem, the application was built with the following requirements:
-   **Key Generation:** The application must be able to generate cryptographically strong RSA public and private key pairs.
-   **Encryption:** Users must be able to encrypt a plaintext message using a valid RSA public key.
-   **Decryption:** Users must be able to decrypt a ciphertext message using the corresponding RSA private key.
-   **Client-Side Operation:** All cryptographic operations must occur exclusively within the user's browser. No data, especially private keys or plaintext messages, should ever be sent to a server.
-   **Usability:** The user interface must be intuitive, guiding the user through the process in a clear, step-by-step manner (Generate -> Encrypt -> Decrypt).
-   **Accessibility:** The tool should be a web application, requiring no installation and accessible from any modern browser.
-   **Data Handling:** The application must provide easy methods for users to copy keys and messages to their clipboard.

---

### 2. Design & Implementation
Design is the process of creating the blueprint for a software system. Implementation is the phase where this design is translated into executable code.

#### Architectural Design
The application is designed as a **Single Page Application (SPA)** with a **purely client-side architecture**. This is a deliberate choice to meet the core security requirement: all logic, state management, and cryptographic computations are handled by the browser's JavaScript engine and the Web Crypto API. There is no backend, database, or server-side processing involved.

#### Technology Stack
-   **Frontend Framework:** **React** with **TypeScript** was chosen for its component-based architecture, which allows for a modular and maintainable codebase. TypeScript adds static typing, reducing runtime errors and improving developer experience.
-   **Styling:** **Tailwind CSS** is used for its utility-first approach, enabling the rapid development of a modern, responsive, and aesthetically pleasing user interface.
-   **Core Cryptography:** The **Web Crypto API**, a native browser interface, is used for all cryptographic operations. This API is a W3C standard, providing low-level access to secure and performant cryptographic primitives implemented by the browser vendor.

#### Implementation Details
-   **Component Structure:** The application is broken down into logical components:
    -   `App.tsx`: The main component that manages the overall layout and state (the generated key pair).
    -   `KeyGenerator.tsx`: A self-contained module for generating new key pairs.
    -   `Encryptor.tsx`: A module for the encryption workflow.
    -   `Decryptor.tsx`: A module for the decryption workflow.
    -   `Card.tsx`, `Button.tsx`, `TextArea.tsx`: Reusable UI components that ensure a consistent look and feel across the application.
-   **State Management:** State is managed locally within components using React's `useState` hook. The generated keys are lifted to the parent `App` component and passed down as props to the Encryptor and Decryptor, ensuring data flows in a predictable, unidirectional pattern.
-   **Logic Encapsulation (Custom Hook):** All interactions with the Web Crypto API are abstracted into a custom hook, `useRsa.ts`. This hook exposes three simple functions (`generateKeys`, `encryptMessage`, `decryptMessage`), hiding the underlying complexity of buffer conversions, key imports/exports, and API calls. This separation of concerns makes the UI components cleaner and focuses them on presentation logic.

---

### 3. Security Analysis & Testing
Security Analysis & Testing (AST) is the systematic process of identifying and resolving vulnerabilities in software to make it more resilient against cyber threats.

#### Core Security Principle: Zero Trust in Servers
The application's greatest security feature is its architecture. By running entirely on the client-side, it eliminates the entire class of risks associated with data in transit and data at rest on a server.
-   **Private Key Secrecy:** The private key is generated and used within the browser's memory and is never transmitted over the network. It exists only for the duration of the user's session.
-   **Message Privacy:** Plaintext messages are encrypted in the browser before they are ever transmitted (if the user chooses to send the ciphertext elsewhere).

#### Cryptographic Security
-   **Algorithm:** The application uses **RSA-OAEP** with **SHA-256**. This is the industry-standard implementation of RSA for encryption.
    -   **RSA:** An asymmetric algorithm whose security is based on the difficulty of factoring large numbers. A 2048-bit modulus is used, which is considered secure for the foreseeable future.
    -   **OAEP (Optimal Asymmetric Encryption Padding):** This is a critical padding scheme that randomizes the encryption process. It prevents deterministic attacks and other vulnerabilities present in "textbook" RSA, ensuring semantic security.
-   **Key Format:** Keys are handled in the **JSON Web Key (JWK)** format, a standardized and widely supported JSON structure for representing cryptographic keys.

#### Vulnerability Mitigation
-   **Cross-Site Scripting (XSS):** React inherently mitigates many XSS vulnerabilities by escaping content rendered in JSX. The application avoids dangerous practices like using `dangerouslySetInnerHTML`.
-   **Data Persistence:** Keys are not stored in `localStorage` or `sessionStorage`. This prevents a potential XSS attack from stealing persisted keys.
-   **Error Handling:** The application gracefully handles common errors, such as malformed keys or incorrect ciphertext, providing clear feedback to the user instead of crashing.

#### Testing Strategy
-   **End-to-End Functional Test:** Verify the complete workflow: generate keys -> use public key to encrypt a message -> use private key to decrypt the resulting ciphertext -> confirm the decrypted message matches the original plaintext.
-   **Negative Testing:** Attempt to decrypt ciphertext with an incorrect private key and verify that the operation fails with a user-friendly error.
-   **Input Validation Testing:** Provide invalid JWK data to the key inputs to ensure the application handles JSON parsing errors correctly.
-   **Usability Testing:** Ensure the "Copy" buttons work as expected and that the UI is responsive across different screen sizes.

---

### 4. Innovation & Application Relevance

Innovation in application development is creating new solutions to address evolving needs.

#### Innovation
The innovation of this tool lies not in inventing a new cryptographic algorithm, but in its **democratization of strong, standardized cryptography**. It abstracts away the significant complexity of command-line tools and libraries, providing a clean, accessible graphical user interface. By leveraging a native browser API that is both powerful and secure, it makes robust end-to-end encryption available to anyone with a web browser, empowering users to protect their own data.

#### Application Relevance
-   **Educational Tool:** It serves as an excellent live demonstration of public-key cryptography. Students and enthusiasts can see the concepts of public/private keys, encryption, and decryption in action without any setup.
-   **Practical Security Tool:** It provides a quick and secure method for individuals to exchange sensitive information. For example, a developer can ask a colleague for an API key, send them their public key, and receive the API key back in an encrypted format that only the developer can decrypt.
-   **Privacy-Enhancing Technology:** In an age of widespread data collection and surveillance, tools that empower individuals with control over their own data are increasingly important. This application aligns with the principles of data minimization and user privacy by design.

---

### 5. Documentation & Presentation

Documentation provides detailed written information about an application, while presentation is the process of communicating that information.

#### Documentation
-   **Project `README.md` (This Document):** This file serves as the central piece of documentation. It is structured to provide a comprehensive understanding of the project's "why" (Problem), "how" (Design), and "what" (Features), targeting both end-users and potential developers.
-   **Inline Code Comments:** The code itself is written to be as self-documenting as possible, with clear variable names and component responsibilities. Key areas, especially within the `useRsa.ts` hook, can be annotated to explain specific cryptographic parameters.

#### Presentation
The application's user interface is its primary form of presentation. It communicates its purpose and functionality through:
-   **Visual Hierarchy:** The design uses `Card` components to visually separate the three main stages of the process, creating a clear and logical flow.
-   **Descriptive Text:** Each section has a clear title and a short description explaining its purpose.
-   **Feedback Mechanisms:** The UI provides immediate feedback, such as loading spinners on buttons during processing, success indicators ("Copied!"), and clear error messages. This keeps the user informed about the application's state.
-   **Simplicity:** The interface avoids clutter and unnecessary options, focusing only on the essential elements required to complete the task, making it accessible to users regardless of their technical expertise.

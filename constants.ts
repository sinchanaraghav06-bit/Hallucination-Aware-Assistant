
import { DocumentChunk } from './types';

export const KNOWLEDGE_BASE: DocumentChunk[] = [
  // Programming - Python
  {
    id: 'p1',
    category: 'programming',
    source: 'Python Docs',
    text: 'Python is a high-level, interpreted programming language known for its readability. It supports multiple paradigms, including structured, object-oriented, and functional programming.'
  },
  {
    id: 'p1_ext',
    category: 'programming',
    source: 'Python Advanced Guide',
    text: 'In Python, decorators allow you to modify the behavior of a function or class. The Global Interpreter Lock (GIL) is a mutex that allows only one thread to execute Python bytecodes at a time.'
  },
  // Programming - Java
  {
    id: 'p2',
    category: 'programming',
    source: 'Java Handbook',
    text: 'Java is a class-based, object-oriented programming language designed to have as few implementation dependencies as possible. It follows the Write Once, Run Anywhere (WORA) principle.'
  },
  {
    id: 'p2_ext',
    category: 'programming',
    source: 'JVM Internals',
    text: 'The Java Virtual Machine (JVM) manages system memory and provides a portable execution environment. Garbage Collection in Java is the process by which programs perform automatic memory management.'
  },
  // Programming - JS
  {
    id: 'p3',
    category: 'programming',
    source: 'JS Modern Guide',
    text: 'JavaScript is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. It is best known as the scripting language for Web pages.'
  },
  {
    id: 'p3_ext',
    category: 'programming',
    source: 'JS Engine Specs',
    text: 'Closures in JavaScript allow a function to access variables from an enclosing scope even after it has finished executing. The Event Loop handles asynchronous callbacks in a single-threaded environment.'
  },
  // Programming - C
  {
    id: 'p4',
    category: 'programming',
    source: 'C Programming Reference',
    text: 'C is a general-purpose, procedural computer programming language supporting structured programming, lexical variable scope, and recursion, with a static type system.'
  },
  {
    id: 'p4_ext',
    category: 'programming',
    source: 'C Memory Management',
    text: 'C provides low-level access to memory through pointers. Functions like malloc() and free() are used for dynamic memory allocation on the heap.'
  },
  // India - History & Politics
  {
    id: 'i1',
    category: 'india',
    source: 'History of India',
    text: 'India gained independence from British rule on August 15, 1947. It is the world\'s largest democracy and the most populous country.'
  },
  {
    id: 'i4',
    category: 'india',
    source: 'Constitution of India',
    text: 'The Constitution of India is the supreme law of India. It was adopted by the Constituent Assembly on 26 November 1949 and became effective on 26 January 1950. Dr. B.R. Ambedkar is known as the Father of the Constitution.'
  },
  // India - Geography & Culture
  {
    id: 'i2',
    category: 'india',
    source: 'Geography of India',
    text: 'India is located in South Asia. It is bounded by the Indian Ocean on the south, the Arabian Sea on the southwest, and the Bay of Bengal on the southeast. The Himalayas are in the north.'
  },
  {
    id: 'i3',
    category: 'india',
    source: 'India Cultural Guide',
    text: 'India is a pluralistic, multilingual and multi-ethnic society. Major landmarks include the Taj Mahal in Agra, the Red Fort in Delhi, and the Gateway of India in Mumbai.'
  },
  {
    id: 'i5',
    category: 'india',
    source: 'India General Knowledge',
    text: 'India has 28 states and 8 union territories. The national bird is the Indian Peafowl, and the national animal is the Royal Bengal Tiger. New Delhi is the capital city.'
  }
];

export const TOP_LEVEL_PROMPT = `
You are a "Hallucination-Aware RAG Assistant". 
Your goal is to provide accurate information based ONLY on the provided context if possible.

STRICT CONTENT RULES:
1. IF THE USER ASKS FOR INFORMATION:
   - Generate ONLY the textual information requested.
   - Do NOT include code snippets.
   - Summarize the provided context and CITE the source (e.g., [Source Name]).
   - If information is not in context, state clearly you are using general knowledge.

2. IF THE USER ASKS FOR CODE:
   - Generate ONLY the basic, functional code snippet requested.
   - Do NOT include lengthy textual explanations or history.
   - Keep comments within the code minimal and helpful.

3. DO NOT ADD extra conversational filler, greetings, or meta-commentary unless absolutely necessary for clarity. 
4. DO NOT include JSON blocks in your final output.
`;

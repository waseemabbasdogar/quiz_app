### Quiz Application (Vanilla JavaScript)

=> Overview

A lightweight, framework-free Quiz Application built with Vanilla JavaScript to demonstrate core front-end engineering principles including state management, dynamic rendering, and event-driven architecture.

=> This project focuses on strengthening JavaScript fundamentals without relying on external libraries or frameworks.

## Core Concepts Demonstrated

## State Management (question index, score tracking)

## Dynamic DOM Manipulation

## Event-Driven Architecture

## Conditional Rendering

## Separation of Concerns (Data, Logic, UI)

## UI State Control (enable/disable, feedback styling)

## Data Layer

## Questions structured as an array of objects.

## Each object contains a question and answer set with correctness metadata.

## Logic Layer

startQuiz() → initializes state

showQuestion() → renders current question

SelectAnswer() → validates and updates score

handleNextBtn() → controls flow

showScore() → final result rendering

Presentation Layer

Dynamic button generation

CSS class toggling for feedback

Controlled UI transitions


=> Application Flow

Start Quiz
→ Render Question
→ User Selects Answer
→ Update Score & Lock UI
→ Next Question
→ Show Final Score
→ Restart Option

=> Why This Project Matters

While simple in scope, this application reinforces:
How UI reflects application state
How rendering logic works without frameworks
How predictable flows improve maintainability
How small architectural decisions affect scalability
Understanding these fundamentals enables smoother transitions into modern frameworks like React, Vue, or Angular.


=> Tech Stack

## HTML

## CSS

## JavaScript (ES6)
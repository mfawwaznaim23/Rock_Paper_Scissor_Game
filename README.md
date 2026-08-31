# Rock Paper Scissors

A browser-based Rock Paper Scissors game built with **HTML, CSS, and
JavaScript** as part of [The Odin
Project](https://www.theodinproject.com/) curriculum.

## Preview

<img width="1876" height="936" alt="Screenshot 2026-08-31 142230" src="https://github.com/user-attachments/assets/04730b96-b109-4f94-a335-03ce82308432" />


## Live Demo

[Play Rock Paper
Scissors](https://mfawwaznaim23.github.io/Rock_Paper_Scissor_Game/)

## About the Project

This project is an interactive Rock Paper Scissors game where the player
competes against the computer for a user-selected number of rounds.

The main focus of the project was learning how to combine **JavaScript
functionality with HTML and CSS** to create an interactive webpage.
JavaScript controls the game logic, keeps track of the game state,
responds to user actions, and dynamically updates the page as each round
is played.

## Features

-   Choose Rock, Paper, or Scissors
-   Play against a randomly generated computer choice
-   Choose the number of rounds to play
-   Track the player's and computer's scores
-   Display the choices made by both players
-   Display the result of each round
-   Display the final winner when all rounds are complete
-   Keep a history of previous rounds
-   Visually distinguish winning, losing, and tied rounds

## JavaScript Functionality

JavaScript is the main part of the game's functionality and is connected
directly to the HTML through DOM manipulation and event listeners.

### Game Logic

The `getComputerChoice()` function uses `Math.random()` to randomly
select Rock, Paper, or Scissors for the computer.

The `playRound()` function handles the logic for each round. It:

1.  Gets the computer's random choice.
2.  Gets the player's choice from the button that was clicked.
3.  Compares the two choices.
4.  Updates the appropriate score.
5.  Creates and displays the round information.
6.  Updates the visual result shown on the page.

The game keeps track of variables such as the human score, computer
score, number of rounds selected, and rounds played.

### DOM Manipulation

I used JavaScript to dynamically create and update HTML elements instead
of having every game result permanently written into the HTML.

For example, the program uses:

-   `document.querySelector()` and `querySelectorAll()` to select
    elements.
-   `document.createElement()` to create new elements.
-   `appendChild()` to add dynamically created elements to the page.
-   `textContent` to update what the user sees.
-   `classList.add()` and `classList.remove()` to change the visual
    state of the game.

This allowed the HTML page to change as the user interacts with the
game.

### Event Listeners

Event listeners connect the buttons in the HTML to the JavaScript game
logic.

When the player clicks Rock, Paper, or Scissors, JavaScript detects the
click and sends the selected button into the game logic.

The number-of-rounds button also uses an event listener to trigger a
`prompt()` that asks the player how many rounds they want to play.

### Dynamic CSS Classes

JavaScript also works together with CSS by dynamically adding and
removing classes depending on the result of the game.

The result container can receive classes such as:

-   `.win`
-   `.lose`
-   `.tie`
-   `.round`

These classes allow CSS to change the appearance of the result message
depending on what is happening in the game.

## HTML & CSS

HTML provides the structure for the game, while CSS controls the layout
and appearance.

I used **Flexbox** throughout the project to organize and align
different parts of the interface.

For example, Flexbox is used to:

-   Center the main title.
-   Arrange the human and computer score sections side by side.
-   Stack the contents inside the player and computer sections.
-   Center and arrange the game buttons.
-   Control spacing between elements using `gap`.
-   Align elements using `justify-content` and `align-items`.

The player and computer sections use Flexbox with a column direction so
that the name, score, and choice can be displayed vertically.

## Connecting JavaScript, HTML, and CSS

One of the main things I practiced in this project was making the three
parts of a webpage work together.

**HTML** provides the initial structure and buttons.

**JavaScript** listens for user interactions, runs the game logic,
creates elements, updates scores and text, and changes CSS classes.

**CSS** controls how those dynamically updated elements look.

For example, when a player chooses Rock, JavaScript detects the button
click, generates the computer's choice, determines the winner, creates
the appropriate round information, and applies the corresponding CSS
class. The user can therefore see the result immediately without
manually refreshing the page.

## What I Learned

This project helped me practice:

-   Using JavaScript to create interactive webpages
-   Connecting JavaScript to HTML through the DOM
-   Using event listeners
-   Creating elements dynamically with `createElement()`
-   Adding elements to the page with `appendChild()`
-   Updating page content with `textContent`
-   Using conditional statements to implement game logic
-   Using `Math.random()` to generate the computer's choice
-   Tracking and updating application state with variables
-   Using JavaScript to add and remove CSS classes
-   Combining HTML, CSS, and JavaScript into one functional application
-   Using Flexbox to create and organize webpage layouts

## How to Run Locally

1.  Clone this repository.
2.  Open the project folder.
3.  Open `index.html` in your browser.

## Credits

This project was created as part of [The Odin
Project](https://www.theodinproject.com/) curriculum.

# Quiz App

A simple multiple-choice quiz app built with vanilla JavaScript to practice DOM manipulation and event handling.

## What it does

- Click "Start Quiz" to begin
- Answer 5 multiple choice questions one at a time
- Selected answer gets highlighted before moving to the next question
- Shows your final score out of total questions at the end
- Restart button to retake the quiz

## Tech used

- HTML
- CSS
- JavaScript (no frameworks/libraries)

## How to run

Just open `index.html` in your browser. No setup or build steps needed.

## Things I'd like to add later

- Timer per question
- Randomize question/choice order
- More question categories to choose from
- Show which answers were right/wrong at the end, not just the score

## What I learned

Mainly worked on managing state across questions (current index, score, whether the selected answer was correct) and toggling elements with `.hidden` instead of rebuilding the DOM from scratch each time.
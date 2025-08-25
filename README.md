# Triangle and Angles Display Interface

This project presents an interface for calculating and displaying a triangle and its angles based on 3 points entered by the user.

# How to Run the Project

Simply open the `index.html` file in a browser. The project works entirely on the client side and doesn't require a server.

# File Structure

index.html      # Main interface - input page and display page
style.css       # Design
script.js       # Logic
README.md       

# Exercise Explanation

1. What method did I use to draw the triangle? Why did I choose it?

I chose HTML5 Canvas for the following reasons:

- Ability to draw lines, circles, text and graphic elements precisely
- Canvas is simple to use for graphics and works smoothly
- The `arc()` function is perfect for drawing angle arcs
- Works in all modern browsers

Rejected alternatives:
- SVG - More complex for dynamic graphics
- CSS + Transforms - Very limited for complex shapes

Rejected Platforms:
- React - Too heavy and complex for a simple task
- Backend implementation (Flask/Django) - Overkill for this exercise
- Decided to keep it light and quick

2. How did I calculate the angle values?

I used the Law of Cosines:

cos(A) = (b² + c² - a²) / (2bc)

Calculation process:
- Calculate side lengths using distance formula: `√[(x₂-x₁)² + (y₂-y₁)²]`
- Apply law of cosines for each angle
- Convert from radians to degrees: `degrees = radians × (180/π)`

Why did I choose this method over vectors?
- Less complex angle calculations

3. What was challenging in the exercise?

Drawing angle arcs in the correct direction: 
   - Handling negative and positive angles
   - Ensuring arcs are always drawn inside the triangle
   - Calculating correct position for angle text



4. Is there anything I couldn't solve? What gaps did I have?

- I solved the whole exercise, but I did used Claude to remind me the cosines formula and its calculation. also to better understand the challange and its possible solutions.

5. Did I use external help (including AI)? If so, how did it help?

Yes, I used AI (Claude) for help with:

   - Technology selection (Canvas vs SVG)
   - Code structure and separation of concerns

   Solving mathematical problems:
   - Implementing law of cosines
   - Calculating angle arc directions

   Generating the css file
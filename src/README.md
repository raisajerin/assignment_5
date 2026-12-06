# DevStack – Build Your Ideal Development Stack
## Project Description

DevStack is a technology selection platform where users can explore different development technologies and build their own technology stack. Users can view technology details, compare categories, and add or remove technologies from their personal stack.

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- DaisyUI
- React Toastify

## Key Features

1. **Explore Technologies:** Users can explore different technologies with their names, descriptions, categories, difficulty levels, and ratings.
2. **Build Your Stack:** Users can add technologies to their personal stack, remove individual items, or remove all selected technologies.
3. **Responsive Design:** The website is designed to work on desktop, tablet, and mobile devices.

---

# React Questions and Answers

### 1. What is JSX?

JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript. It makes React components easier to create and understand.

### 2. What are Props and State?

**Props:** Props are used to pass data from a parent component to a child component.

**State:** State is used to manage data inside a component. When state changes, React updates the user interface.

### 3. What is useState? How did you use it in your project?

useState is a React Hook that allows us to manage state in functional components.

In my project, I used useState to manage the selected technologies in the user's stack. When a user adds or removes a technology, the stack updates automatically.

### 4. What is useEffect? How is JSON data loaded in React?

useEffect is a React Hook used to handle side effects, such as API calls and data fetching.

In my project, I loaded technology data from a JSON file using the fetch() function. I used React's use() Hook and Suspense to handle the loading process and display a loading message while the data is being fetched.

### 5. Why is the key prop important when using map()?

The key prop helps React identify each item in a list. It allows React to update the list efficiently when items are added, removed, or changed.

In my project, I used the technology ID as the key when displaying technology cards.

### 6. What is Conditional Rendering? Give an example from your project.

Conditional rendering means displaying different content based on a condition.

In my project, the Add to Stack button changes its text when a technology is already added.

Example:

```tsx
{isAdded ? "✓ Added to Stack" : "Add to Stack"}
```

### 7. How do parent and child components communicate in React?

A parent component can pass data and functions to a child component using props.

In my project, the Technologies component passes technology data, stack data, and the onAdd function to the AvailableTech component. The child component calls the function when a user clicks the Add to Stack button.

---

## Project Purpose

The purpose of DevStack is to help developers explore available technologies and organize their preferred development tools in one place.
# React Tic-Tac-Toe

A simple Tic-Tac-Toe game built in React as part of my ongoing front-end development journey.

This project was created by following along with [Academind's React course](https://acad.link/reactjs), with my own modifications and learning challenges throughout. It represents the culmination of concepts covered in the "React Essentials" sections of the course — and serves as one of my first steps into building and sharing work publicly.

---

## 🚀 Features

- Two player, Turn-based gameplay (Player X vs Player O)
- Editable player names
- Game log that tracks each move
- Draw and win detection
- Restart functionality
- Input state management using `useState`
- Derived state to reduce unnecessary re-renders
- Dynamic rendering of game board and turns log
- Clean component structure

---

## 🛠️ Technologies Used

- **React** (Functional Components + Hooks)
- **JavaScript**
- **CSS** (Vanilla CSS provided by Academind, I intend to restyle with Tailwind in the future.)
- Basic modular file structure with props, state lifting, and custom logic

---

## 💡 What I Learned

- How to manage component state effectively with `useState`
- When and how to lift state to parent components
- How to derive state (e.g., active player logic) from existing state variables
- How to pass functions and data as props between components
- The importance of keeping UI and state logic decoupled
- Best practices for building reusable, clean, and testable UI components

---

## 📌 Known Limitations

This is a learning project, and while it works as expected, it was intentionally kept simple:

- No AI opponent
- No animations or transitions (yet)
- No persistent game state
- Game is not yet responsive for smaller screens (planned improvement)
- Some UX issues, like having to delete placeholder player names on edit

---

## 📚 Next Steps / Possible Improvements

This is a living project that I plan to improve over time. There are still parts of the codebase I’d like to clean up and refactor as I gain more experience and confidence. Here are a few potential improvements I’d like to explore as I continue learning and practicing:

### Styling

- [ ] Replace course-provided CSS with Tailwind
- [ ] Add responsive design for mobile

### Gameplay Features

- [ ] Best of 3 game mode
- [ ] Improve UX when editing player names

### AI

- [ ] Add simple opponent (random moves)
- [ ] Add smart opponent using minimax algorithm

### Deployment

- [ ] Deploy to Vercel or Netlify

### Advanced Concepts

- [ ] Explore `useReducer` for state management

---

## 🧠 Reflections

This is the first project I've pushed publicly while learning React. There were definitely moments of frustration — especially when managing derived state, lifting state, and understanding how component props flowed — but, I feel like I learned a lot of the essentials of React development (which was the point), and seeing it all come together gave me the momentum to keep going.

---

## 🧑‍💻 About Me

I’m Justin Kingma — a former robotics test engineer turned self-taught front-end developer, building in public to stay accountable and, hopefully, help others doing the same. I’m currently focused on front-end technologies like React and Tailwind, with plans to expand into backend and full-stack development in the future.

You can find me here:

- GitHub: [@justin-kingma](https://github.com/justin-kingma)

---

## 📂 How to Run Locally

```bash
git clone https://github.com/your-username/react-tic-tac-toe.git
cd react-tic-tac-toe
npm install
npm run dev
```

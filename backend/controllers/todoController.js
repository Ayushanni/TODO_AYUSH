import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.userId }); // uses req.userId from token
    console.log(todos)   
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch todos' });
  }
};



export const createTodo = async (req, res) => {
  try {
    const { title, description, rating } = req.body;
    const newTodo = new Todo({
      title,
      description,
      rating,
      user: req.userId, 
    });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ message: 'Failed to create todo' });
  }
};

export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, description, rating } = req.body;
  const todo = await Todo.findOneAndUpdate({ _id: id, user: req.userId }, { title, description, rating }, { new: true });
  res.json(todo);
};

export const deleteTodo = async (req, res) => {
  const { id } = req.params;
  await Todo.findOneAndDelete({ _id: id, user: req.userId });
  res.json({ message: 'Deleted' });
};

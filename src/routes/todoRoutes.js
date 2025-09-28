import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.send('this is todo route');// this gets executed when user visit http://localhost:3000/todo
});

router.post('/', (req, res) => {

});

router.put('/:id', (req, res) => {

});

router.delete('/:id', (req, res) => {

});

export default router;
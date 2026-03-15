const router = require('express').Router()
const {expense} = require('./model')
const {v4:uuid} = require('uuid')
const { tokenCheck, roleCheck } = require('./middleware')


router.post('/add',tokenCheck, roleCheck(['user']),async (req,res) => {
    const newexpense = new expense({
        ...req.body,
        expenseId: uuid(),

    })
    await newexpense.save()
    res.status(201).json({ message:'Expense added successfully', expense: newexpense })

})

router.get('/view',tokenCheck, roleCheck(['user']),async (req,res) => {
    res.json(await expense.find())
})

router.delete('/cancel/:id',tokenCheck, roleCheck(['user']),async (req,res) => {
    await expense.findOneAndDelete({_id:req.params.id})
    res.json({"message":`${req.params.id} has been cancelled`})
})

router.patch('/register/:id',tokenCheck, roleCheck(['user']),async (req,res) => {
    const updated = await expense.findOneAndUpdate(
        { _id: req.params.id },
        req.body,
        { new: true }
    )
    if (!updated) return res.status(404).json({message:'Expense not found'})
        res.json(updated)
})



module.exports = router


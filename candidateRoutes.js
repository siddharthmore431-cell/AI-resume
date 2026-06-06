import express from 'express';

const router = express.Router();

router.get('/', (req,res)=>{
  res.json([{name:'Marcus', atsScore:98}]);
});

export default router;

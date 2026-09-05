import {app} from './app.ts'

const port=3000;
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
})
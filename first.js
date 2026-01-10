const form = document.querySelector('form')

const alltask = document.querySelector('#alltask')

const input=document.querySelector('input')


form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const text=input.value.trim() ;//removing unnecessary spaces
    if(text=="")
        return;

    const parent=document.createElement('div');
    parent.style.marginTop='20px'

    const task=document.createElement('span')
    task.textContent=text

    task.style.marginRight='20px'

    const deleteButton= document.createElement('button')
    deleteButton.textContent='Delete'
    deleteButton.style.width='50px'
 
    const doneButton= document.createElement('button') 
    doneButton.textContent='Done'    
    doneButton.style.width='50px'
     
    doneButton.style.marginRight='10px'


    //adding span , buttons in parent div

    parent.append(task,doneButton,deleteButton)

    alltask.append(parent)


    deleteButton.addEventListener('click',()=>{
        parent.remove()
    })

    doneButton.addEventListener('click',()=>{
        task.style.textDecoration='line-through'
        task.style.color='grey'
    })

    form.reset()


})












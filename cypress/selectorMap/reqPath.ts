export const reqPathSelector = {
    cypresscard:{
        path:'div[class="project-group-card"]',
        type: 'css'
    },
    viewProject:{
        path: 'div[class="btn"]',
        type: 'css'
    },
    requestFilter:{
        path: '//p[normalize-space()="Requested"]',
        type: 'xpath'
    },
    query:{
        path: '//p[normalize-space()= "Query"]',
        type: 'xpath'
    },
    partialsubFilter:{
        path: '//p[normalize-space()= "Parital Sub"]',
        type: 'xpath'
    },
    submittedFilter:{
        path: '//p[normalize-space()= "Submitted"]',
        type: 'xpath'
    },
    partialacc:{
        path: '//p[normalize-space()= "Parital Acc"]',
        type: 'xpath'
    },
    partialrej:{
        path: '//p[normalize-space()= "Parital Rej"]',
        type: 'xpath'
    },
    accepted:{
        path: '//p[normalize-space()= "Accepted"]',
        type: 'xpath'
    },
    rejected:{
        path: '//p[normalize-space()= "Rejected"]',
        type: 'xpath'
    },
    search:{
        path: 'input[placeholder= "Search"]',
        type: 'xpath'
    },
    rowselection:{
        path: '//div[@class="ant-table-body"]',
        type: 'xpath'
    },
    movetoSubmit:{
        path: '//li[normalize-space()="Move to Submit"]',
        type: 'xpath'
    },
    confirmButtonForPartialReject:{
        path: '(//button[@type="button"])[6]' ,
        type: 'xpath'

    },
    confirmButton:{
        path: '(//button[@type="button"])[4]',
        type: 'xpath'
    },
    movetoPartialsubmit:{
        path: '//li[normalize-space()= "Move to Partial Submit"]',
        type: 'xpath'
    },
    reject:{
        path: '(//button[@type="submit"])[2]',
        type: 'xpath'
    },
    partialReject:{
        path: '(//button[@type="submit"])[2]',
        type: 'xpath'
    },
    partialConfirbutton:{
        path:'(//button[@type="submit"])[2]',
        type: 'xpath'
    },
    movetoQuery:{
        path: '//li[normalize-space()="Move to Submit"]',
        type: 'xpath'
    },
    attachment:{
        path: '(//button[contains(@type,"submit")])[4]',
        type: 'xpath'
    },
    description:{
        path: '(//textarea[@id= "horizontal_login_description"])[1]',
        type: 'xpath'
    },
    chooseFile:{
        path: '(//label[normalize-space()= "Choose File"])[1]',
        type: 'xpath'
    },
    saveButton:{
        path: '//span[normalize-space()= "Save"]',
        type: 'xpath'
    },
    queryTextField:{
        path: 'input[placeholder= "Type Text"]',
        type: 'css'
    },
    moretoview:{
        path: 'div[class= "query-text"] a',
        type: 'css'
    }
}
 

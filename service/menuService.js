import { models } from "../db/database.js"

const menu= models.menuItems

export const addMenuItems=async(name,description,price,category,isVeg)=>{

    //check the menu is already exist to prevent duplicate

    const findMenu= await menu.findOne({where:{name:name}})
    if(findMenu){
        throw Error('Menu is already exist in the system')
    }

    //creating the menu
    const menuItems= await menu.create({
        name:name,
        description:description,
        price:price,
        category:category,
        isVeg: isVeg? true :false,
        isAvailable:true

    })

    return {
        menu:menuItems,
        message:`${name} was added in the menu`
    }

}

export const removeFromStock=async(id)=>{
    const findMenu= await menu.findByPk(id)

    if(!findMenu){
        throw new Error('no menu found')
    }

    findMenu.isAvailable= false
    findMenu.save()
    return {
        message:`updated ${findMenu.name} in the system`
    }
}

export const viewItems=async()=>{
    const findItems= await menu.findAll()
    if(!findItems){
        throw new Error('failed to fetch the menu items')
    }

    return {
        items:findItems
    }
}
class elderSister //class name for my elder sister
{
    constructor(name,age)
    {
        this.name=name
        this.age=age
    }
    display()
    {
        document.write("Have a superior day!"+"<br><hr>")
    }
}
//Parent class is elderSister and brother is child class
class brother extends elderSister 
{

}

var objs1=new elderSister("Amaira",15)
document.write("My sister's name is " + objs1.name +"<br>")
document.write("My sister's age is " + objs1.age +"<br>")
objs1.display()


var objs2=new elderSister("Ayanna",13)
document.write("My sister's name is " + objs2.name +"<br>")
document.write("My sister's age is " + objs2.age +"<br>")
objs2.display()

var objs3=new brother("Udai",11)
document.write("My brother's name is " + objs3.name +"<br>")
document.write("My brother's age is " + objs3.age +"<br>")
objs2.display()

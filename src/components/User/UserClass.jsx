import React from "react";
class UserClass extends React.Component{
     constructor(props){
        super(props);
        
        // this.state={
        //   userinfo:{
        //     name:'dummy',
        //     location:'delhi',
        //   }
        // }
        console.log('child const called');
     }
    // async componentDidMount(){
    //     console.log('api called');
    //     const data=await fetch("https://api.github.com/users/FreeGuy85");
    //     const json=await data.json();
    //     console.log(json);
    //     this.setState(
    //       {
    //         userinfo:json,
    //       }
    //     )
    //  }
     componentDidUpdate(){
       console.log('finally render solved');
       
     }
     componentWillUnmount(){
      console.log('componentWillUnmount called');
      
     }
     render(){
      console.log('child rendered called');
      
     const{name,address}=this.props;
      return(
       <div className="user-card">
  
        <h2>Name:{name}</h2>
        <h3>Location:{address}</h3>

       </div>
      )
     }
}
export default UserClass
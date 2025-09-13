import User from "../User/User";
import UserClass from "../User/UserClass";
import userContext from "../../utils/userContext";
import { useContext } from "react";
const About = () => {
  const { loggedinUser } = useContext(userContext);
  return (
    <div>
      <h1 className="p-3 text-gray-800"> About section</h1>
      <User name={loggedinUser} address={"odisha"} handel={"@user1345"} />
      <UserClass name={"Debasis"} address={"pune"} />
    </div>
  );
};
export default About;

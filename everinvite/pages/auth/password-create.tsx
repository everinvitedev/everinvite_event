import AuthMain from "@/components/AuthWrap/AuthWrap";
import NewPasswordForm from "@/components/NewPasswordForm/NewPasswordForm";
import Wrapper from "@/layout/wrapper/Wrapper";




const Passwordr = () => {


  return (
    <Wrapper pageName="Save Password">
      <AuthMain>
        <NewPasswordForm/>
      </AuthMain>
    </Wrapper>
  );
};

export default Passwordr;

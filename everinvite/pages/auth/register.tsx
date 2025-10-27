import AuthMain from "@/components/AuthWrap/AuthWrap";
import RegisterForm from "@/components/authentication/register-form";
import Wrapper from "@/layout/wrapper/Wrapper";

const Register = () => {
  return (
    <Wrapper pageName="Regsiter">
      <AuthMain isLeftBook>
        <RegisterForm />
      </AuthMain>
    </Wrapper>
  );
};

export default Register;

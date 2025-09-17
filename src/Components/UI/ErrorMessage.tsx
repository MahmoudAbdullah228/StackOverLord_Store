interface IProps {
  message: string;
}

const ErrorMessage = ({ message }: IProps) => {
  return message ? (
    <span className="block text-red-700 text-xs font-semibold">{message}</span>
  ) : null;
};

export default ErrorMessage;

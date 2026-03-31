export default function ErrorMsg({ msg }) {
  return msg ? <p className="text-red-600 text-sm mt-1">{msg}</p> : null;
}

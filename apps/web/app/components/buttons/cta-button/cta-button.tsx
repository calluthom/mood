interface CTAButtonProps {
  text: string;
  onClick: () => void;
}
export default function CTAButton({ text, onClick }: CTAButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-lavender-300 py-8 px-10 rounded-3xl hover:bg-lavender-200 transition-colors cursor-pointer"
    >
      <span className="text-white font-normal text-base">{text}</span>
    </button>
  );
}

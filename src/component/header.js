function Header(){
    return (
      <div className="h-14 w-full fixed bg-blur backdrop-blur-sm flex gap-4 items-center pl-7 pt-3">
        <img src="/images/AI.svg" alt="Logo" className="h-14 w-14" />
        <div className="text-4xl font-bold font-mono">AI Presentation</div>
      </div>
    );
};
export default Header;
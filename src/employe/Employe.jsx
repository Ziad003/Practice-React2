const Employe = ({info}) => {
    console.log(info)
  return (
    <div className="border-1 m-2 rounded-lg p-3 text-center">
        <h3>Name:{info.name}</h3>
      <p>Physics:{info.physics}</p>
      <p>Math:{info.math}</p>
      <p>Average:{info.avgMarks.toFixed(2)}</p>
    </div>
  );
};

export default Employe;

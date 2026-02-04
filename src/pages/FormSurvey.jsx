import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addData } from "../redux/reducers/formSurvey";
import { Link } from "react-router";

export default function FormSurvey() {
  const { handleSubmit, register, reset } = useForm();
  const dispatch = useDispatch();
  // const form = useSelector(state=> state.survey.form)
  // console.log(form)
  function action(data) {
    dispatch(addData(data));
    reset()
  }
  return (
    <main className="px-[30%] py-[5%] bg-violet-50 accent-violet-500">
      <section className="bg-white flex flex-col gap-5 p-5 shadow-md border-t-20 border-t-violet-600 rounded-2xl mb-5">
        <h1 className="text-5xl">Form survey perokok</h1>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et autem
          illo quibusdam eaque tempore at, rerum laudantium explicabo recusandae
          in ab, aperiam delectus unde soluta quam, iure vel excepturi placeat.
        </p>
        <span className="text-red-500">* = required</span>
      </section>
      <form
        action=""
        onSubmit={handleSubmit(action)}
        className="flex flex-col gap-5"
      >
        <label
          htmlFor="name"
          className={"p-5 rounded-2xl bg-white flex flex-col gap-5"}
        >
          <p className="text-xl">
            Siapa nama anda?<span className="text-red-500">*</span>
          </p>
          <div>
            <input
              type="text"
              placeholder="Jawaban Anda"
              className="outline-none border-b w-full border-violet-500"
              {...register("name")}
            />
          </div>
        </label>
        <label
          htmlFor="age"
          className={"p-5 rounded-2xl bg-white flex flex-col gap-5"}
        >
          <p className="text-xl">
            Berapa umur anda?<span className="text-red-500">*</span>
          </p>
          <div>
            <input
              type="number"
              placeholder="Jawaban Anda"
              className="outline-none border-b w-full border-violet-500"
              {...register("age")}
            />
          </div>
        </label>
        <label
          htmlFor="male"
          className={"p-5 rounded-2xl bg-white flex flex-col gap-5"}
        >
          <p className="text-xl">
            Apa jenis kelamin anda?<span className="text-red-500">*</span>
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <input
                id="male"
                type="radio"
                value="male"
                className="w-5 h-5"
                {...register("gender")}
              />
              <label htmlFor="male">Laki-laki</label>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="radio"
                value="female"
                className="w-5 h-5"
                {...register("gender")}
              />
              <label htmlFor="female">Perempuan</label>
            </div>
          </div>
        </label>
        <label
          htmlFor="yes"
          className={"p-5 rounded-2xl bg-white flex flex-col gap-5"}
        >
          <p className="text-xl">
            Apakan anda merokok?<span className="text-red-500">*</span>
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                value="yes"
                className="w-5 h-5"
                {...register("smoker")}
              />
              <label htmlFor="yes">Ya</label>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="radio"
                value="no"
                className="w-5 h-5"
                {...register("smoker")}
              />
              <label htmlFor="no">Tidak</label>
            </div>
          </div>
        </label>
        <section className="p-5 bg-white rounded-2xl flex flex-col gap-3">
          <p className="text-xl">Rokok yang pernah dicoba</p>
          {["Gudang Garam", "Lucky Strike", "Marlboro", "Esse"].map((item) => (
            <label key={item} className="flex gap-2">
              <input
                type="checkbox"
                value={item}
                className="w-5 h-5"
                {...register("cigarette")}
              />
              {item}
            </label>
          ))}
        </section>
        <div className="flex justify-between items-center">
          <button className="p-2 px-3 bg-violet-500 text-white cursor-pointer rounded-md">
            Submit
          </button>
          <button
            type="reset"
            className="text-violet-500 font-semibold cursor-pointer"
          >
            Reset Form
          </button>
        </div>
        <Link to="/table">Show Table</Link>
      </form>
    </main>
  );
}

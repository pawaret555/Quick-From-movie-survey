
import TextField from "./TextField";
import MovieList from "./MovieList";

function SurveyForm({
  name,
  email,
  selectedMovie,
  comment,
  errors,
  onNameChange,
  onEmailChange,
  onMovieChange,
  onCommentChange,
  onSubmit,
  onReset,
  movies,
}) {
  return (
    <div className="w-full rounded-xl bg-gray-950 border border-gray-800 shadow-xl overflow-hidden">
      <div className="p-6">

        <h1 className="text-3xl font-bold text-red-500 mb-6">
          Movie Survey
        </h1>

        <form onSubmit={onSubmit}>

          <TextField
            label="ชื่อ"
            name="name"
            type="text"
            value={name}
            onChange={onNameChange}
          />

          {errors.name && (
            <p className="text-red-500 text-sm mb-3">
              {errors.name}
            </p>
          )}

          <TextField
            label="อีเมล"
            name="email"
            type="email"
            value={email}
            onChange={onEmailChange}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mb-3">
              {errors.email}
            </p>
          )}

          <MovieList
            movies={movies}
            selectedMovie={selectedMovie}
            onMovieChange={onMovieChange}
          />

          {errors.selectedMovie && (
            <p className="text-red-500 text-sm mb-3">
              {errors.selectedMovie}
            </p>
          )}

          <div className="mb-4">
            <label className="block mb-2">
              ความคิดเห็นเพิ่มเติม
            </label>

            <textarea
              name="comment"
              value={comment}
              onChange={onCommentChange}
              className="w-full rounded-lg bg-gray-800 border border-gray-600 p-3 text-white"
              rows="3"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-5 py-2 hover:bg-red-700"
            >
              ส่งแบบสำรวจ
            </button>

            <button
              type="button"
              onClick={onReset}
              className="rounded-lg bg-gray-600 px-5 py-2 hover:bg-gray-700"
            >
              Reset
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default SurveyForm;

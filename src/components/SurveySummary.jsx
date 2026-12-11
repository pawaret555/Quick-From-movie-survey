
function SurveySummary({ formData, movies, onRestart }) {
    return (
      <div className="w-full rounded-xl bg-gray-950 border border-gray-800 shadow-xl overflow-hidden">
        <div className="p-6">
  
          <h2 className="text-3xl font-bold text-red-500 mb-6">
            สรุปแบบสำรวจ
          </h2>
  
          <div className="space-y-4">
            <p>
              ชื่อ: {formData.name}
            </p>
  
            <p>
              อีเมล: {formData.email}
            </p>
  
            <p>
              ภาพยนตร์ที่เลือก: {formData.selectedMovie}
            </p>
  
            {formData.comment && (
              <p>
                ความคิดเห็น: {formData.comment}
              </p>
            )}
          </div>
  
          <button
            type="button"
            onClick={onRestart}
            className="mt-6 rounded-lg bg-red-600 px-5 py-2 hover:bg-red-700"
          >
            เริ่มทำแบบสำรวจใหม่
          </button>
  
        </div>
      </div>
    );
  }
  
  export default SurveySummary;
  
const LoadingSpinner = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-white flex justify-center items-center z-50">
      <div className="w-12 h-12 border-3 border-gray-200 border-t-gray-800 rounded-full animate-spin"></div>
    </div>
  )
}

export default LoadingSpinner
useEffect(() => {
  if (isAuthenticated) {
    navigate("/agenda", { replace: true });
  }
}, [isAuthenticated, navigate]);
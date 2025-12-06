# Broken App Issues

# 1. line 16: missing err in catch. i.e. catch --> catch(err)

# 2. line 2: axios should be declare as const not let.

# 3. line 3: app should be declared as const not var.

# 4. line 7-10: ran before the previous promises resolved, so couldn't get data out and the script break with error returned.
# I changed it such that the axios requests are started in parallel and I use promise.all to pause the script until all promises are resolved. Then I saved the results as a responses array, from which I can extract the useful data out in the next line.
# I also changed all variable to const since they don't need to change within the async function. 

# 5. line 5: add async to the callback function so that I can await for the results to return later.

# 6. Added app.use(express.json()) to indicate that the post request body will be sent as json. 

# 7. line 12: changed it to send back json by simply doing res.json() to simplify the code.

# 8. Finally, I added a 404 handler and a generic error handler. 
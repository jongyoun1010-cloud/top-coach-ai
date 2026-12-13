TOP COACH AI - WINDOWS INSTALLER

1. Download and install Node.js LTS:
   https://nodejs.org/

2. Extract the complete project ZIP to a normal folder.
   Do not run the script from inside the ZIP preview.

3. Double-click:
   build-windows.bat

4. Wait for npm install and the Windows packaging process to finish.
   The installer will be created in:
   release\

5. Run the generated Setup.exe to install the application.

NOTES
- An internet connection is required on the first build so npm can download dependencies.
- This script builds the current v0.1.0 prototype.
- The app is not yet connected to Riot API or live matchup/statistics services.
- The first build can take several minutes.
- If Windows SmartScreen warns about an unsigned app, this is expected for an
  unsigned personal prototype. Only run software you built from source you trust.

; Test only. Use the real access probes, substitute the UAC dialog and run no installer.
Unicode true
RequestExecutionLevel user
OutFile "${OUTPUT}"
!include LogicLib.nsh
!include FileFunc.nsh
!define APP_EXECUTABLE_FILENAME "DiscArchive Music.exe"
!include "${SOURCE}"
!ifdef CHECK_SETUP_MANIFEST
  !insertmacro customHeader
!endif
Var installMode
Var hasPerMachineInstallation
Var hasPerUserInstallation
Var perUserInstallationFolder
Var admin
Var inner
Var upgrading
!define UAC_IsAdmin '$admin == "1"'
!define UAC_IsInnerInstance '$inner == "1"'
!define isUpdated '$upgrading == "1"'

!macro UAC_RunElevated
  ReadEnvStr $0 "TEST_ERROR"
  StrCpy $1 "1"
  StrCpy $2 "73"
!macroend
!macro UAC_AsUser_GetGlobal outvar srcvar
  !if "${srcvar}" == "$PROFILE"
    StrCpy ${outvar} "$PROFILE"
  !else
    ReadEnvStr ${outvar} "TEST_ORIGINAL"
  !endif
!macroend

Function .onInit
  ReadEnvStr $INSTDIR "TEST_DIR"
  StrCpy $perUserInstallationFolder $INSTDIR
  StrCpy $installMode "CurrentUser"
  StrCpy $hasPerUserInstallation "1"
  ReadEnvStr $hasPerMachineInstallation "TEST_MACHINE"
  ReadEnvStr $admin "TEST_ADMIN"
  ReadEnvStr $inner "TEST_INNER"
  ReadEnvStr $upgrading "TEST_UPGRADE"
  !insertmacro customInit
  SetErrorLevel 0
  Quit
FunctionEnd
Section
SectionEnd

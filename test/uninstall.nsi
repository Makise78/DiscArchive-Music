; Build and exercise the actual removal macros on a disposable directory only.
Unicode true
RequestExecutionLevel user
OutFile "${OUTPUT}"
SilentInstall silent
!include LogicLib.nsh
!include FileFunc.nsh
!define BUILD_UNINSTALLER
!define DISC_CACHE_PROFILE "${TARGET}\test-profile"
!define DISC_CACHE_INSTALLER "${TARGET}\test-updater\installer.exe"
!define APP_EXECUTABLE_FILENAME "DiscArchive Music.exe"
!define UNINSTALL_FILENAME "Uninstall DiscArchive Music.exe"
!define INSTALL_REGISTRY_KEY "Software\DiscArchive-Uninstall-Test\${TEST_ID}"
!define UNINSTALLER_OUT_FILE "${OUTPUT}"
!include "${SOURCE}"

Var installMode
!insertmacro customHeader
Var perUserInstallationFolder
Var hasPerMachineInstallation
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
Section
  WriteRegStr HKCU "${INSTALL_REGISTRY_KEY}" "InstallLocation" "${TARGET}"
  WriteUninstaller "${TARGET}\${UNINSTALL_FILENAME}"
SectionEnd
Function un.checkAppRunning
FunctionEnd
Function un.onInit
  StrCpy $INSTDIR "${TARGET}"
  StrCpy $perUserInstallationFolder $INSTDIR
  StrCpy $installMode "CurrentUser"
  StrCpy $hasPerMachineInstallation "0"
  ReadEnvStr $admin "TEST_ADMIN"
  ReadEnvStr $inner "TEST_INNER"
  StrCpy $upgrading "0"
  !insertmacro customUnInit
FunctionEnd
Function un.atomicRMDir
  Abort
FunctionEnd
Function un.restoreFiles
  Abort
FunctionEnd
Section "Uninstall"
  !insertmacro customRemoveFiles
  DeleteRegKey HKCU "${INSTALL_REGISTRY_KEY}"
  DeleteRegKey /ifempty HKCU "Software\DiscArchive-Uninstall-Test"
  SetErrorLevel 0
SectionEnd

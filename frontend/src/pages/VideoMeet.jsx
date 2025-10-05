import React, { useEffect, useRef, useState } from 'react'
import "../Styles/VideoMeet.css";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


let server_url = 'http://localhost:8000/';
let connections = {};

let peerConfigConnections = {
    'iceServer': [
        { 'urls': 'stun:stun.l.google.com:19302' }
    ]
}

const VideoMeetComponent = () => {

    let socketRef = useRef();
    let socketIdRef = useRef();
    let localVideoRef = useRef();

    let [videoAvailable, setVideoAvailable] = useState(true);
    let [audioAvailable, setAudioAvailable] = useState(true);

    let [video, setVideo] = useState();
    let [audio, setAudio] = useState();
    let [screen, setScreen] = useState();
    let [model, setModel] = useState();
    let [screenAvailable, setScreenAvailable] = useState();
    let [messages, setMessages] = useState([]);
    let [message, setMessage] = useState('');
    let [newMessages, setNewMessages] = useState(0);
    let [askForUsername, setAskForUsername] = useState(true);
    let [username, setUsername] = useState('');
    let videoRef = useRef([]);
    let [videos, setVideos] = useState([]);


    let getPermissions = async () => {
        try{
            let videoPermission = await navigator.mediaDevices.getUserMedia({ video: true});
            if(videoPermission){
                setVideoAvailable(true);
            }
            else{
                setVideoAvailable(false)
            }

            let audioPermission = navigator.mediaDevices.getUserMedia({audio: true});
            if(audioPermission){
                setAudioAvailable(true)
            }
            else{
                setAudioAvailable(false);
            }

            if(navigator.mediaDevices.getDisplayMedia){
                setScreenAvailable(true);
            }
            else{
                setScreenAvailable(false)
            }

            if(videoAvailable || audioAvailable){
                const userMediaStream = await navigator.mediaDevices.getUserMedia({video: videoAvailable, audio: audioAvailable})

                if(userMediaStream){
                    window.localStream = userMediaStream;
                    if(localVideoRef.current) {
                        localVideoRef.current.
                    }
                }
            }
        }
        catch{

        }
    };

    useEffect(() => {
        getPermissions();
    }, [])

    return (
        <div>
            {
                askForUsername === true ?
                    <div className='containerr'>
                        <h2>Enter into lobby</h2>
                        <TextField id="outlined-basic" label="Username" value={username} onChange={(e) => setUsername(e.target.value)} variant="outlined" />
                        <Button variant="contained">Contained</Button>

                        <div>
                            <video ref={localVideoRef} autoPlay muted></video>
                        </div>
                    </div> : <></>
            }
        </div>
    )
}

export default VideoMeetComponent
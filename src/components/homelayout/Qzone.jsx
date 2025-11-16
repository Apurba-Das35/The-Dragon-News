import React from 'react';
import siwmmingImg from "../../assets/swimming.png"
import classroomImg from "../../assets/class.png"
import playgroundImg from "../../assets/playground.png"

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mb-5'>Q-zone</h2>
            <div className='space-y-5'>
                <img src={siwmmingImg} alt="" />
                <img src={classroomImg} alt="" />
                <img src={playgroundImg} alt="" />
            </div>
        </div>
    );
};

export default Qzone;
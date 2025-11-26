import {Component} from 'react';
import './index.css';


class Feedback extends Component{
  state={isFeedbackGiven:false}

  onClickEmoji=()=>{
    this.setState({isFeedbackGiven:true})
  }

  renderFeedbackQuestions=()=>{
    const {resources}=this.props
    const {emojis}=resources

    return(
      <div className="feedback-question-container">
        <h1 className="feedback-question">
          How satisfied are you wit our customer support performance?
        </h1>
        <ul className="emojis-list">
          {emojis.map(emoji=>(
            <li key={emoji.id}>
              <button type="button" className="emoji-button" onClick={this.onClickEmoji}>
                <img src={emoji.imageUrl} alt={emoji.name} className="emoji"/>
                <br/>
                <span className="emoji-name">{emoji.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )

  }

  renderThankyouCard=()=>{
   const {resources}=this.props
   const {loveEmojiUrl}=resources

   return(
    <div className="thank-you-card">
      <img src={loveEmojiUrl} alt="love emoji" className="love-emoji"/>
      <h1 className="thank-you-heading">Thank You</h1>
      <p className="description">We will use your feedback to improve our customer support performance.</p>
    </div>
   )

  }

  render(){
    const {isFeedbackGiven}=this.state
    return(
      <div className="app-container">
        <div className="feedback-card">
          {isFeedbackGiven?this.renderThankyouCard():this.renderFeedbackQuestions()}
        </div>        
      </div>
    )
  }


}

export default Feedback;